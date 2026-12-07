import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';

import { HISTORY_PAGE_SIZE } from '../constants/HISTORY';
import { fetchHistoryPage } from '../services/historyService';
import type { GameSummary } from '../types/history.types';

type HistoryStatus = 'loading' | 'error' | 'ready';

/** Mes parties terminées, page par page (5 par 5) avec précédent / suivant. */
export function useGameHistory() {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [to, setTo] = useState(0);
  const [total, setTotal] = useState(0);
  const [prevTo, setPrevTo] = useState<number | null>(null);
  const [nextTo, setNextTo] = useState<number | null>(null);
  const [status, setStatus] = useState<HistoryStatus>('loading');
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  // Seule la dernière page demandée s'affiche (clics rapides sur précédent / suivant)
  const requestIdRef = useRef(0);
  // Page courante, lue au retour sur l'onglet sans relancer l'effet à chaque page
  const toRef = useRef(0);

  // Remplace la page affichée par celle qui commence à `start`
  const loadPage = useCallback(async (start: number) => {
    const requestId = ++requestIdRef.current;
    try {
      const page = await fetchHistoryPage(start);
      if (requestId !== requestIdRef.current) {
        return;
      }
      toRef.current = start;
      setTo(start);
      setGames(page.games);
      setTotal(page.total);
      setPrevTo(page.prevTo);
      setNextTo(page.nextTo);
      setStatus('ready');
    } catch {
      if (requestId === requestIdRef.current) {
        setStatus((current) => (current === 'ready' ? current : 'error'));
      }
    }
  }, []);

  // À chaque affichage : on recharge la page courante (une partie a pu se terminer)
  useFocusEffect(
    useCallback(() => {
      void loadPage(toRef.current);
    }, [loadPage]),
  );

  const goTo = async (start: number | null) => {
    if (start === null) {
      return;
    }
    setIsPageLoading(true);
    await loadPage(start);
    setIsPageLoading(false);
  };

  const retry = async () => {
    setStatus('loading');
    await loadPage(toRef.current);
  };

  // Tirer pour rafraîchir : retour aux parties les plus récentes
  const refresh = async () => {
    setIsRefreshing(true);
    await loadPage(0);
    setIsRefreshing(false);
  };

  return {
    games,
    total,
    page: Math.floor(to / HISTORY_PAGE_SIZE) + 1,
    pageCount: Math.max(Math.ceil(total / HISTORY_PAGE_SIZE), 1),
    hasPrev: prevTo !== null,
    hasNext: nextTo !== null,
    status,
    isPageLoading,
    isRefreshing,
    goPrev: () => goTo(prevTo),
    goNext: () => goTo(nextTo),
    retry,
    refresh,
  };
}
