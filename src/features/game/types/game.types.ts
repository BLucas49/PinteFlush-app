import type { CardId } from '@/features/ar';

import type { RoomPhase } from './room.types';

export type GamePhase = RoomPhase;

export type PlayerRole = 'D' | 'SB' | 'BB' | 'none';

export interface GamePlayer {
  id: string;
  firstName: string;
  lastName: string;
  role: PlayerRole;
  totalChips: number;
  currentBet?: number;
  isWaiting?: boolean;
  /** Remplace le statut calculé (couché, tapis, main dévoilée…). */
  status?: string;
  /** C'est à ce joueur de parler. */
  isActive?: boolean;
  /** Cartes dévoilées à l'abattage. */
  revealedCards?: CardId[];
  // Temps restant du joueur actif
  secondsLeft?: number;
  turnDuration?: number;
}

export interface CurrentPlayer {
  isMyTurn: boolean;
  firstName: string;
  lastName: string;
  totalChips: number;
  currentBet: number;
  followAmount: number;
  minRaise: number;
  /** Absente tant que les cartes ne sont pas distribuées. */
  hand: [CardId, CardId] | null;
  secondsLeft: number;
  turnDuration: number;
  canCheck: boolean;
  canRaise: boolean;
  /** Mise totale maximale = tapis. */
  maxRaise: number;
  /** Pas d'ajustement de la relance (grosse blinde). */
  raiseStep: number;
  isEliminated: boolean;
  /** Le joueur participe à la main en cours (non couché). */
  isInHand: boolean;
}

export interface GameInfo {
  title: string;
  subtitle: string;
}
