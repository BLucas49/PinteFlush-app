import { useMemo } from 'react';

import { TURN_DURATION_S } from '../constants/GAME';
import { useGameStore } from '../store/gameStore';
import type { CurrentPlayer, GameInfo, GamePlayer } from '../types/game.types';
import type { HandResult, RoomPlayer, RoomSnapshot } from '../types/room.types';
import { toCardId, toHand } from '../utils/cards';
import { getLegalActions } from '../utils/legalActions';
import { getRoles } from '../utils/roles';

const playerStatus = (player: RoomPlayer, result: HandResult | null): string | undefined => {
  const revealed = result?.revealed.find((r) => r.id === player.sessionId);
  if (revealed) {
    return revealed.handName;
  }
  if (player.eliminated) {
    return 'Éliminé';
  }
  if (!player.connected) {
    return 'Déconnecté';
  }
  if (player.folded) {
    return 'Couché';
  }
  if (player.allIn) {
    return 'Tapis';
  }
  return undefined;
};

const toGameInfo = (snapshot: RoomSnapshot): GameInfo => ({
  title: 'Partie en cours',
  subtitle:
    snapshot.phase === 'waiting'
      ? 'En attente des joueurs'
      : `Main ${snapshot.handNumber} · Hold'em NL · Blindes ${snapshot.smallBlind} / ${snapshot.bigBlind}`,
});

/** Convertit l'état de la room en props des composants de l'écran de jeu. */
export const useGameView = (secondsLeft: number) => {
  const snapshot = useGameStore((s) => s.snapshot);
  const sessionId = useGameStore((s) => s.sessionId);
  const hand = useGameStore((s) => s.hand);
  const lastResult = useGameStore((s) => s.lastResult);

  return useMemo(() => {
    if (!snapshot) {
      return null;
    }
    const roles = getRoles(snapshot);
    const me = snapshot.players.find((p) => p.sessionId === sessionId) ?? null;
    // Adversaires dans l'ordre de parole, à partir de ma gauche
    const others = me
      ? [...snapshot.players.filter((p) => p.seat > me.seat), ...snapshot.players.filter((p) => p.seat < me.seat)]
      : snapshot.players;

    const opponents: GamePlayer[] = others.map((player) => {
      const revealed = lastResult?.revealed.find((r) => r.id === player.sessionId);
      const isActive = snapshot.currentPlayerId === player.sessionId;
      return {
        id: player.sessionId,
        firstName: player.name,
        lastName: '',
        role: roles[player.sessionId] ?? 'none',
        totalChips: player.chips,
        currentBet: player.bet > 0 ? player.bet : undefined,
        status: playerStatus(player, lastResult),
        isActive,
        revealedCards: revealed?.cards.map(toCardId),
        secondsLeft: isActive ? secondsLeft : undefined,
        turnDuration: TURN_DURATION_S,
      };
    });

    const legal = getLegalActions(snapshot, sessionId);
    const currentPlayer: CurrentPlayer | null = me
      ? {
          isMyTurn: legal.isMyTurn,
          firstName: me.name,
          lastName: '',
          totalChips: me.chips,
          currentBet: me.bet,
          followAmount: legal.callAmount,
          minRaise: legal.minRaiseTo,
          hand: me.inHand ? toHand(hand) : null,
          secondsLeft,
          turnDuration: TURN_DURATION_S,
          canCheck: legal.canCheck,
          canRaise: legal.canRaise,
          maxRaise: legal.maxRaiseTo,
          raiseStep: snapshot.bigBlind,
          isEliminated: me.eliminated,
          isInHand: me.inHand && !me.folded,
        }
      : null;

    return {
      snapshot,
      me,
      info: toGameInfo(snapshot),
      opponents,
      currentPlayer,
      lastResult,
    };
  }, [snapshot, sessionId, hand, lastResult, secondsLeft]);
};
