import { act, renderHook, waitFor } from '@testing-library/react-native';

import { fetchHistoryPage } from '../services/historyService';
import type { GameSummary, HistoryPage } from '../types/history.types';
import { useGameHistory } from './useGameHistory';

jest.mock('../services/historyService', () => ({
  fetchHistoryPage: jest.fn(),
  fetchOpponents: jest.fn(async () => []),
}));
jest.mock('@/features/auth', () => ({
  useAuthStore: (selector: (state: object) => unknown) => selector({ user: { id: 'u1' } }),
}));
// Hors navigateur : l'écran est considéré comme affiché dès le montage
jest.mock('@react-navigation/native', () => {
  const { useEffect } = jest.requireActual<typeof import('react')>('react');
  return { useFocusEffect: (effect: () => void) => useEffect(effect, [effect]) };
});

const fetchPage = fetchHistoryPage as jest.Mock;

const TOTAL = 8;

const ALL = {
  result: 'all',
  opponentId: null,
};

const game = (index: number): GameSummary => ({
  id: `g${index}`,
  name: `Partie ${index}`,
  endedAt: '2026-10-24T18:30:00.000Z',
  playersCount: 3,
  winner: null,
  me: {
    place: 1,
    eloDelta: 16,
  },
});

/** Page de 5 parties à partir de `to`, sur un historique de 8. */
const pageFrom = (to: number): HistoryPage => ({
  games: Array.from({ length: Math.min(5, TOTAL - to) }, (_, i) => game(to + i)),
  total: TOTAL,
  prevTo: to === 0 ? null : Math.max(to - 5, 0),
  nextTo: to + 5 < TOTAL ? to + 5 : null,
});

describe('useGameHistory', () => {
  beforeEach(() => {
    fetchPage.mockReset();
    fetchPage.mockImplementation((_userId: string, to: number) => Promise.resolve(pageFrom(to)));
  });

  it('charge la première page au montage', async () => {
    const { result } = await renderHook(() => useGameHistory());

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(fetchPage).toHaveBeenCalledWith('u1', 0, ALL);
    expect(result.current.games.map(({ id }) => id)).toEqual(['g0', 'g1', 'g2', 'g3', 'g4']);
    expect(result.current).toMatchObject({
      total: 8,
      page: 1,
      pageCount: 2,
      hasPrev: false,
      hasNext: true,
    });
  });

  it('suivant remplace la liste par la page suivante, précédent y revient', async () => {
    const { result } = await renderHook(() => useGameHistory());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    await act(() => result.current.goNext());
    expect(fetchPage).toHaveBeenLastCalledWith('u1', 5, ALL);
    expect(result.current.games.map(({ id }) => id)).toEqual(['g5', 'g6', 'g7']);
    expect(result.current).toMatchObject({
      page: 2,
      hasPrev: true,
      hasNext: false,
    });

    await act(() => result.current.goPrev());
    expect(fetchPage).toHaveBeenLastCalledWith('u1', 0, ALL);
    expect(result.current.page).toBe(1);
  });

  it('ne charge rien au-delà des bornes', async () => {
    const { result } = await renderHook(() => useGameHistory());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    await act(() => result.current.goPrev());
    expect(fetchPage).toHaveBeenCalledTimes(1);
  });

  it('garde la page affichée si la suivante échoue, et passe en erreur au premier chargement', async () => {
    fetchPage.mockRejectedValueOnce(new Error('réseau'));
    const { result } = await renderHook(() => useGameHistory());
    await waitFor(() => expect(result.current.status).toBe('error'));

    await act(() => result.current.retry());
    expect(result.current.status).toBe('ready');

    fetchPage.mockRejectedValueOnce(new Error('réseau'));
    await act(() => result.current.goNext());
    expect(result.current.status).toBe('ready');
    expect(result.current.page).toBe(1);
  });

  it('un filtre recharge la première page', async () => {
    const { result } = await renderHook(() => useGameHistory());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    await act(() => result.current.goNext());

    const wins = {
      result: 'win',
      opponentId: null,
    } as const;
    await act(() => result.current.setFilters(wins));

    expect(fetchPage).toHaveBeenLastCalledWith('u1', 0, wins);
    expect(result.current.page).toBe(1);
  });
});
