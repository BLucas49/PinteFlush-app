import { axiosInstance } from '@/shared/lib/axios';

import type { LeaderboardPage } from '../types/leaderboard.types';
import { fetchLeaderboardPage, fetchPlayingFields, LEADERBOARD_ROUTES } from './leaderboardService';

jest.mock('@/shared/lib/axios', () => ({ axiosInstance: { get: jest.fn() } }));

const get = axiosInstance.get as jest.Mock;

const reply = (data: unknown) =>
  get.mockResolvedValueOnce({
    data: {
      success: true,
      data,
    },
  });

describe('leaderboardService', () => {
  beforeEach(() => get.mockReset());

  it('demande la page à partir de `to` et renvoie les données telles quelles', async () => {
    const page: LeaderboardPage = {
      players: [],
      me: null,
      total: 25,
      nextTo: 20,
    };
    reply(page);

    await expect(fetchLeaderboardPage(10)).resolves.toEqual(page);
    expect(get).toHaveBeenCalledWith(LEADERBOARD_ROUTES.page, { params: { to: 10 } });
  });

  it('envoie le centre et le rayon, et convertit les positions au format MapLibre [lng, lat]', async () => {
    reply([
      {
        id: 'g1',
        name: 'Le Monday Club',
        lastGameId: 'g3',
        location: {
          latitude: 47.2205,
          longitude: -1.556,
        },
        gamesCount: 3,
      },
    ]);

    const fields = await fetchPlayingFields({
      limit: 10,
      radiusKm: 1,
      center: [-1.5536, 47.2184],
    });

    expect(get).toHaveBeenCalledWith(LEADERBOARD_ROUTES.fields, {
      params: {
        limit: 10,
        radius: 1,
        latitude: 47.2184,
        longitude: -1.5536,
      },
    });
    expect(fields).toEqual([
      {
        id: 'g1',
        name: 'Le Monday Club',
        lastGameId: 'g3',
        lngLat: [-1.556, 47.2205],
        gamesCount: 3,
      },
    ]);
  });

  it("n'envoie ni centre ni rayon quand la position est inconnue", async () => {
    reply([]);

    await fetchPlayingFields({
      limit: 10,
      radiusKm: 1,
      center: null,
    });

    expect(get).toHaveBeenCalledWith(LEADERBOARD_ROUTES.fields, { params: { limit: 10 } });
  });
});
