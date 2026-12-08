import { useEffect, useState } from 'react';

import { useAuthStore } from '@/features/auth';

import { fetchGameSummary } from '../services/historyService';
import type { GameSummary } from '../types/history.types';

type GameSummaryStatus = 'idle' | 'loading' | 'error' | 'ready';

interface LoadedGame {
  gameId: string;
  game: GameSummary | null;
}

export function useGameSummary(gameId: string | null) {
  const userId = useAuthStore((s) => s.user?.id) ?? '';
  const [loaded, setLoaded] = useState<LoadedGame | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (gameId === null) {
      return undefined;
    }
    let isCurrent = true;
    fetchGameSummary(userId, gameId)
      .then(
        (game) =>
          isCurrent &&
          setLoaded({
            gameId,
            game,
          }),
      )
      .catch(
        () =>
          isCurrent &&
          setLoaded({
            gameId,
            game: null,
          }),
      );
    return () => {
      isCurrent = false;
    };
  }, [userId, gameId, attempt]);

  const current = gameId !== null && loaded?.gameId === gameId ? loaded : null;
  let status: GameSummaryStatus = 'loading';
  if (gameId === null) {
    status = 'idle';
  } else if (current) {
    status = current.game ? 'ready' : 'error';
  }

  const retry = () => {
    setLoaded(null);
    setAttempt((value) => value + 1);
  };

  return {
    game: current?.game ?? null,
    status,
    retry,
  };
}
