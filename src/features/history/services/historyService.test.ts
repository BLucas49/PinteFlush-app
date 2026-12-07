import { axiosInstance } from '@/shared/lib/axios';

import type { GameSummary, HistoryPage } from '../types/history.types';
import { fetchGameSummary, fetchHistoryPage, HISTORY_ROUTES } from './historyService';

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

describe('historyService', () => {
  beforeEach(() => get.mockReset());

  it('demande la page à partir de `to`', async () => {
    const page: HistoryPage = {
      games: [GAME],
      total: 8,
      prevTo: 0,
      nextTo: null,
    };
    reply(page);

    await expect(fetchHistoryPage(5)).resolves.toEqual(page);
    expect(get).toHaveBeenCalledWith(HISTORY_ROUTES.page, { params: { to: 5 } });
  });

  it('récupère une seule partie par son id', async () => {
    reply(GAME);

    await expect(fetchGameSummary('g1')).resolves.toEqual(GAME);
    expect(get).toHaveBeenCalledWith('/auth/history/g1');
  });
});
