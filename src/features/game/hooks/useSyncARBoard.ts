import { useEffect } from 'react';

import { useARBoardStore } from '@/features/ar';

import type { ServerCard } from '../types/room.types';
import { toCardId } from '../utils/cards';

/** Affiche sur le tapis AR les cartes communes reçues du serveur. */
export const useSyncARBoard = (board: ServerCard[] | null) => {
  const key = board?.join() ?? null;

  useEffect(() => {
    if (key === null) {
      return;
    }
    const cards = key ? key.split(',') : [];
    useARBoardStore.getState().setBoard(
      cards.map((card) => ({
        id: toCardId(card),
        faceUp: true,
      })),
    );
  }, [key]);
};
