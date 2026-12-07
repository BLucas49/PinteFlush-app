import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

import { fetchLeaderboardPage } from '../services/leaderboardService';
import type { LeaderboardPlayer } from '../types/leaderboard.types';

type LeaderboardStatus = 'loading' | 'error' | 'ready';

// Ajoute les nouveaux joueurs à la suite, sans doublon
const appendPlayers = (current: LeaderboardPlayer[], next: LeaderboardPlayer[]) => [
  ...current,
  ...next.filter((player) => !current.some(({ id }) => id === player.id)),
];

/** Classement chargé 10 joueurs par 10. */
export function useLeaderboard() {
  const [players, setPlayers] = useState<LeaderboardPlayer[]>([]);
  const [me, setMe] = useState<LeaderboardPlayer | null>(null);
  const [total, setTotal] = useState(0);
  const [nextTo, setNextTo] = useState<number | null>(null);
  const [status, setStatus] = useState<LeaderboardStatus>('loading');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Charge 10 joueurs à partir de `to` : 0 remplace la liste, sinon on ajoute à la suite
  const loadPage = useCallback(async (to: number) => {
    try {
      const page = await fetchLeaderboardPage(to);
      setPlayers((current) => (to === 0 ? page.players : appendPlayers(current, page.players)));
      setMe(page.me);
      setTotal(page.total);
      setNextTo(page.nextTo);
      setStatus('ready');
    } catch {
      if (to === 0) {
        setStatus('error');
      }
    }
  }, []);

  // À chaque affichage de l'onglet : on repart du top 10
  useFocusEffect(
    useCallback(() => {
      void loadPage(0);
    }, [loadPage]),
  );

  const refresh = async () => {
    setIsRefreshing(true);
    await loadPage(0);
    setIsRefreshing(false);
  };

  const loadMore = async () => {
    if (nextTo === null || isLoadingMore) {
      return;
    }
    setIsLoadingMore(true);
    await loadPage(nextTo);
    setIsLoadingMore(false);
  };

  return {
    players,
    me,
    total,
    hasMore: nextTo !== null,
    status,
    isRefreshing,
    isLoadingMore,
    refresh,
    loadMore,
  };
}
