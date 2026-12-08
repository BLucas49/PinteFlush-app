import AsyncStorage from '@react-native-async-storage/async-storage';

import { axiosInstance } from '@/shared/lib/axios';
import { AppError } from '@/shared/lib/errors';

import type { GameSummary, HistoryPage } from '../types/history.types';
import { clearHistoryCache, fetchGameSummary, fetchHistoryPage, HISTORY_ROUTES } from './historyService';

jest.mock('@/shared/lib/axios', () => ({ axiosInstance: { get: jest.fn() } }));

const get = axiosInstance.get as jest.Mock;

const reply = (data: unknown) =>
  get.mockResolvedValueOnce({
    data: {
      success: true,
      data,
    },
  });

const GAME: GameSummary = {
  id: 'g1',
  name: 'Le Friday Deepstack',
  endedAt: '2026-10-24T18:30:00.000Z',
  playersCount: 3,
  winner: {
    id: 'u1',
    firstName: 'Jean',
    lastName: 'Dupont',
  },
  me: {
    place: 1,
    eloDelta: 16,
  },
};

const ALL = {
  result: 'all',
  opponentId: null,
} as const;

const PAGE: HistoryPage = {
  games: [GAME],
  total: 8,
  prevTo: 0,
  nextTo: null,
};

const offline = () => get.mockRejectedValueOnce(new AppError('NETWORK', 'Impossible de joindre le serveur.'));

describe('historyService', () => {
  beforeEach(async () => {
    get.mockReset();
    await AsyncStorage.clear();
  });

  it('demande la page à partir de `to`, avec les filtres', async () => {
    reply(PAGE);

    await expect(
      fetchHistoryPage('u1', 5, {
        result: 'win',
        opponentId: 'u2',
      }),
    ).resolves.toEqual(PAGE);
    expect(get).toHaveBeenCalledWith(HISTORY_ROUTES.page, {
      params: {
        to: 5,
        result: 'win',
        opponent: 'u2',
      },
    });
  });

  it('rend la page en cache quand le serveur est injoignable, au même compte seulement', async () => {
    reply(PAGE);
    await fetchHistoryPage('u1', 0, ALL);

    offline();
    await expect(fetchHistoryPage('u1', 0, ALL)).resolves.toEqual({
      ...PAGE,
      offline: true,
    });
    offline();
    await expect(fetchHistoryPage('u2', 0, ALL)).rejects.toThrow('Impossible de joindre');
  });

  it('ne masque pas un refus du serveur et efface le cache à la demande', async () => {
    reply(GAME);
    await expect(fetchGameSummary('u1', 'g1')).resolves.toEqual(GAME);

    get.mockRejectedValueOnce(new AppError('NOT_FOUND', 'Partie introuvable'));
    await expect(fetchGameSummary('u1', 'g1')).rejects.toThrow('Partie introuvable');

    await clearHistoryCache('u1');
    offline();
    await expect(fetchGameSummary('u1', 'g1')).rejects.toThrow('Impossible de joindre');
  });
});
