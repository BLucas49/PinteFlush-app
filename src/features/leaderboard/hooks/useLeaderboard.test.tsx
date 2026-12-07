import { act, renderHook, waitFor } from '@testing-library/react-native';

import { AppError } from '@/shared/lib/errors';

import { fetchLeaderboardPage } from '../services/leaderboardService';
import type { LeaderboardPage, LeaderboardPlayer } from '../types/leaderboard.types';
import { useLeaderboard } from './useLeaderboard';

jest.mock('../services/leaderboardService', () => ({ fetchLeaderboardPage: jest.fn() }));
// Hors navigateur : l'écran est considéré comme affiché dès le montage
jest.mock('@react-navigation/native', () => {
  const { useEffect } = jest.requireActual<typeof import('react')>('react');
  return { useFocusEffect: (effect: () => void) => useEffect(effect, [effect]) };
});

const fetchPage = fetchLeaderboardPage as jest.Mock;

const player = (rank: number): LeaderboardPlayer => ({
  id: `p${rank}`,
  rank,
  firstName: 'Joueur',
  lastName: String(rank),
  elo: 1000 - rank,
  gamesPlayed: 1,
  avatarUrl: null,
});

const ME = player(25);

/** Page de 10 joueurs à partir de `to`, sur un classement de 25. */
const pageFrom = (to: number): LeaderboardPage => {
  const players = Array.from({ length: Math.min(10, 25 - to) }, (_, i) => player(to + i + 1));
  return {
    players,
    me: ME,
    total: 25,
    nextTo: to + 10 < 25 ? to + 10 : null,
  };
};

describe('useLeaderboard', () => {
  beforeEach(() => fetchPage.mockReset());

  it('charge le top 10 et mon classement au montage', async () => {
    fetchPage.mockResolvedValueOnce(pageFrom(0));

    const { result } = await renderHook(() => useLeaderboard());

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(fetchPage).toHaveBeenCalledWith(0);
    expect(result.current.players).toHaveLength(10);
    expect(result.current.me).toEqual(ME);
    expect(result.current.total).toBe(25);
    expect(result.current.hasMore).toBe(true);
  });

  it('enchaîne les pages sans doublon et s’arrête à la dernière', async () => {
    fetchPage
      .mockResolvedValueOnce(pageFrom(0))
      .mockResolvedValueOnce(pageFrom(10))
      .mockResolvedValueOnce(pageFrom(20));

    const { result } = await renderHook(() => useLeaderboard());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    await act(() => result.current.loadMore());
    await waitFor(() => expect(result.current.players).toHaveLength(20));
    expect(fetchPage).toHaveBeenNthCalledWith(2, 10);

    await act(() => result.current.loadMore());
    await waitFor(() => expect(result.current.players).toHaveLength(25));
    expect(fetchPage).toHaveBeenNthCalledWith(3, 20);
    expect(result.current.hasMore).toBe(false);
    expect(new Set(result.current.players.map((p) => p.id)).size).toBe(25);

    await act(() => result.current.loadMore());
    expect(fetchPage).toHaveBeenCalledTimes(3);
  });

  it('passe en erreur si la première page échoue, puis se rétablit avec refresh', async () => {
    fetchPage.mockRejectedValueOnce(new AppError('NETWORK', 'Impossible de joindre le serveur.'));
    fetchPage.mockResolvedValueOnce(pageFrom(0));

    const { result } = await renderHook(() => useLeaderboard());
    await waitFor(() => expect(result.current.status).toBe('error'));

    await act(() => result.current.refresh());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.players).toHaveLength(10);
  });

  it('garde la liste si une page suivante échoue', async () => {
    fetchPage.mockResolvedValueOnce(pageFrom(0));
    fetchPage.mockRejectedValueOnce(new AppError('SERVER', 'Erreur serveur'));

    const { result } = await renderHook(() => useLeaderboard());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    await act(() => result.current.loadMore());

    expect(result.current.players).toHaveLength(10);
    expect(result.current.status).toBe('ready');
    expect(result.current.isLoadingMore).toBe(false);
  });
});
