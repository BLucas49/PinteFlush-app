import type { RoomPlayer, RoomSnapshot } from '../types/room.types';
import { toCardId, toHand } from './cards';
import { getRoles } from './roles';
import { toSnapshot } from './snapshot';

const seat = (sessionId: string, seatIndex: number): RoomPlayer =>
  ({
    sessionId,
    seat: seatIndex,
    inHand: true,
  }) as RoomPlayer;

describe('toCardId', () => {
  it('convertit le format serveur en identifiant de texture AR', () => {
    expect(toCardId('As')).toBe('A_spades');
    expect(toCardId('Td')).toBe('10_diamonds');
    expect(toCardId('2c')).toBe('2_clubs');
    expect(toHand(['Kh', 'Qh'])).toEqual(['K_hearts', 'Q_hearts']);
    expect(toHand([])).toBeNull();
  });
});

describe('getRoles', () => {
  it('à 3 joueurs : D, SB puis BB', () => {
    const snapshot = {
      dealerId: 'b',
      players: [seat('a', 0), seat('b', 1), seat('c', 2)],
    } as RoomSnapshot;
    expect(getRoles(snapshot)).toEqual({
      b: 'D',
      c: 'SB',
      a: 'BB',
    });
  });

  it('en tête-à-tête : le donneur est petite blinde, affiché D', () => {
    const snapshot = {
      dealerId: 'a',
      players: [seat('a', 0), seat('b', 1)],
    } as RoomSnapshot;
    expect(getRoles(snapshot)).toEqual({
      a: 'D',
      b: 'BB',
    });
  });
});

describe('toSnapshot', () => {
  it('trie les joueurs par siège et utilise toJSON() si disponible', () => {
    const state = {
      toJSON: () => ({
        phase: 'flop',
        board: ['As', 'Kd', '2c'],
        players: {
          y: seat('y', 1),
          x: seat('x', 0),
        },
      }),
    };
    const snapshot = toSnapshot(state);

    expect(snapshot.phase).toBe('flop');
    expect(snapshot.board).toEqual(['As', 'Kd', '2c']);
    expect(snapshot.players.map((p) => p.sessionId)).toEqual(['x', 'y']);
  });

  it('retourne un état vide par défaut', () => {
    expect(toSnapshot(undefined)).toMatchObject({
      phase: 'waiting',
      players: [],
      board: [],
    });
  });
});
