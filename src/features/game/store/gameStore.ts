import { create } from 'zustand';

import type { HandResult, RankingEntry, RoomSnapshot, ServerCard } from '../types/room.types';

export type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'error' | 'disconnected';

interface GameStoreState {
  status: ConnectionStatus;
  error: string | null;
  roomId: string | null;
  sessionId: string | null;
  snapshot: RoomSnapshot | null;
  /** Mes cartes privées pour la main en cours. */
  hand: ServerCard[];
  /** Résultat de la dernière main terminée. */
  lastResult: HandResult | null;
  /** Classement final, conservé après la sortie de la room pour l'écran de fin. */
  ranking: RankingEntry[] | null;
  /** Dernier refus d'action renvoyé par le serveur. */
  actionError: string | null;

  reset: () => void;
  setConnecting: () => void;
  setConnected: (roomId: string, sessionId: string) => void;
  setError: (message: string) => void;
  setDisconnected: () => void;
  setSnapshot: (snapshot: RoomSnapshot) => void;
  setHand: (cards: ServerCard[]) => void;
  setResult: (result: HandResult) => void;
  setRanking: (ranking: RankingEntry[]) => void;
  setActionError: (message: string | null) => void;
}

const initialState = {
  status: 'idle' as ConnectionStatus,
  error: null,
  roomId: null,
  sessionId: null,
  snapshot: null,
  hand: [],
  lastResult: null,
  ranking: null,
  actionError: null,
};

export const useGameStore = create<GameStoreState>()((set) => ({
  ...initialState,
  reset: () => set(initialState),
  setConnecting: () =>
    set({
      ...initialState,
      status: 'connecting',
    }),
  setConnected: (roomId, sessionId) =>
    set({
      status: 'connected',
      roomId,
      sessionId,
      error: null,
    }),
  setError: (error) =>
    set({
      status: 'error',
      error,
    }),
  setDisconnected: () => set({ status: 'disconnected' }),
  setSnapshot: (snapshot) => set({ snapshot }),
  // Nouvelle main : on efface le résultat précédent
  setHand: (hand) =>
    set({
      hand,
      lastResult: null,
      actionError: null,
    }),
  setResult: (lastResult) => set({ lastResult }),
  setRanking: (ranking) => set({ ranking }),
  setActionError: (actionError) => set({ actionError }),
}));
