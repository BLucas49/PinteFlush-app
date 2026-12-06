import type { RoomPlayer, RoomSnapshot } from '../types/room.types';
import { getLegalActions, NO_ACTIONS } from './legalActions';

const player = (sessionId: string, overrides: Partial<RoomPlayer> = {}): RoomPlayer => ({
  sessionId,
  userId: sessionId,
  name: sessionId,
  seat: 0,
  chips: 1000,
  bet: 0,
  folded: false,
  allIn: false,
  inHand: true,
  ready: true,
  connected: true,
  eliminated: false,
  finishedPlace: 0,
  ...overrides,
});

const snapshot = (overrides: Partial<RoomSnapshot> = {}): RoomSnapshot => ({
  phase: 'preflop',
  handNumber: 1,
  board: [],
  pot: 0,
  currentBet: 20,
  minRaise: 20,
  smallBlind: 10,
  bigBlind: 20,
  dealerId: 'a',
  currentPlayerId: 'a',
  expectedPlayers: 2,
  startDeadlineAt: 0,
  turnEndsAt: 0,
  players: [
    player('a', {
      bet: 10,
      chips: 990,
    }),
    player('b', {
      seat: 1,
      bet: 20,
      chips: 980,
    }),
  ],
  ...overrides,
});

describe('getLegalActions', () => {
  it("n'autorise rien hors de mon tour", () => {
    expect(getLegalActions(snapshot(), 'b')).toEqual(NO_ACTIONS);
    expect(getLegalActions(null, 'a')).toEqual(NO_ACTIONS);
  });

  it('propose de suivre la différence et de relancer au double', () => {
    expect(getLegalActions(snapshot(), 'a')).toEqual({
      isMyTurn: true,
      canCheck: false,
      canCall: true,
      callAmount: 10,
      canRaise: true,
      minRaiseTo: 40,
      maxRaiseTo: 1000,
    });
  });

  it('plafonne au tapis quand le tapis est court', () => {
    const short = snapshot({
      players: [
        player('a', {
          bet: 10,
          chips: 5,
        }),
        player('b', {
          seat: 1,
          bet: 20,
        }),
      ],
    });
    const legal = getLegalActions(short, 'a');

    expect(legal.callAmount).toBe(5);
    expect(legal.canRaise).toBe(false);
  });

  it('autorise le check quand la mise est égalisée', () => {
    const legal = getLegalActions(snapshot({ currentPlayerId: 'b' }), 'b');
    expect(legal.canCheck).toBe(true);
    expect(legal.canCall).toBe(false);
  });
});
