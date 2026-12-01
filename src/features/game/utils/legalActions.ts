import type { LegalActions, RoomSnapshot } from '../types/room.types';

export const NO_ACTIONS: LegalActions = {
  isMyTurn: false,
  canCheck: false,
  canCall: false,
  callAmount: 0,
  canRaise: false,
  minRaiseTo: 0,
  maxRaiseTo: 0,
};

/** Reproduit les règles du serveur pour activer les bons boutons (le serveur reste l'arbitre). */
export const getLegalActions = (snapshot: RoomSnapshot | null, sessionId: string | null): LegalActions => {
  if (!snapshot || !sessionId || snapshot.currentPlayerId !== sessionId) {
    return NO_ACTIONS;
  }
  const me = snapshot.players.find((p) => p.sessionId === sessionId);
  if (!me) {
    return NO_ACTIONS;
  }

  const toCall = snapshot.currentBet - me.bet;
  const maxRaiseTo = me.bet + me.chips;
  return {
    isMyTurn: true,
    canCheck: toCall === 0,
    canCall: toCall > 0,
    callAmount: Math.min(toCall, me.chips),
    canRaise: maxRaiseTo > snapshot.currentBet,
    minRaiseTo: Math.min(snapshot.currentBet + snapshot.minRaise, maxRaiseTo),
    maxRaiseTo,
  };
};
