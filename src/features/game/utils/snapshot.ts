import type { RoomPhase, RoomPlayer, RoomSnapshot } from '../types/room.types';

type RawState = Partial<Omit<RoomSnapshot, 'players' | 'board'>> & {
  board?: unknown;
  players?: unknown;
};

const toJSON = (state: unknown): RawState => {
  if (state && typeof state === 'object' && 'toJSON' in state && typeof state.toJSON === 'function') {
    return state.toJSON() as RawState;
  }
  return (state ?? {}) as RawState;
};

/** Convertit l'état Colyseus (schéma décodé) en objet simple pour le store. */
export const toSnapshot = (state: unknown): RoomSnapshot => {
  const raw = toJSON(state);
  const players = Object.values((raw.players ?? {}) as Record<string, RoomPlayer>).sort((a, b) => a.seat - b.seat);

  return {
    phase: (raw.phase ?? 'waiting') as RoomPhase,
    handNumber: raw.handNumber ?? 0,
    board: Array.isArray(raw.board) ? (raw.board as string[]) : [],
    pot: raw.pot ?? 0,
    currentBet: raw.currentBet ?? 0,
    minRaise: raw.minRaise ?? 0,
    smallBlind: raw.smallBlind ?? 0,
    bigBlind: raw.bigBlind ?? 0,
    dealerId: raw.dealerId ?? '',
    currentPlayerId: raw.currentPlayerId ?? '',
    expectedPlayers: raw.expectedPlayers ?? 0,
    startDeadlineAt: raw.startDeadlineAt ?? 0,
    turnEndsAt: raw.turnEndsAt ?? 0,
    players,
  };
};
