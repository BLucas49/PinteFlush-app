/** Contrat avec la room Colyseus `game_room` (voir PinteFlush-back/src/rooms). */

/** Carte serveur sur 2 caractères : rang (2-9, T, J, Q, K, A) + couleur (s, h, d, c). Ex. "As", "Td". */
export type ServerCard = string;

export type RoomPhase = 'waiting' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown' | 'finished';

export interface RoomPlayer {
  sessionId: string;
  name: string;
  seat: number;
  chips: number;
  /** Mise sur le tour d'enchères en cours. */
  bet: number;
  folded: boolean;
  allIn: boolean;
  inHand: boolean;
  ready: boolean;
  connected: boolean;
  eliminated: boolean;
  finishedPlace: number;
}

export interface RoomSnapshot {
  phase: RoomPhase;
  handNumber: number;
  board: ServerCard[];
  /** Jetons ramassés au centre, hors mises du tour en cours. */
  pot: number;
  currentBet: number;
  minRaise: number;
  smallBlind: number;
  bigBlind: number;
  dealerId: string;
  currentPlayerId: string;
  /** Fin du tour du joueur courant (timestamp ms), 0 hors enchères. */
  turnEndsAt: number;
  /** Triés par siège. */
  players: RoomPlayer[];
}

export interface HandResult {
  board: ServerCard[];
  winners: {
    id: string;
    amount: number;
    handName: string | null;
  }[];
  revealed: {
    id: string;
    cards: ServerCard[];
    handName: string;
  }[];
  eliminatedIds: string[];
}

export interface RankingEntry {
  id: string;
  name: string;
  place: number;
}

export interface LegalActions {
  isMyTurn: boolean;
  canCheck: boolean;
  canCall: boolean;
  callAmount: number;
  canRaise: boolean;
  /** Mise totale minimale visée par une relance (« relancer à »). */
  minRaiseTo: number;
  /** Mise totale maximale = tapis. */
  maxRaiseTo: number;
}
