import { axiosInstance } from '@/shared/lib/axios';
import type { ApiSuccess } from '@/shared/types/api.types';

import type { LeaderboardPage, PlayingField, PlayingFieldsQuery } from '../types/leaderboard.types';

export const LEADERBOARD_ROUTES = {
  page: '/auth/leaderboard',
  fields: '/auth/leaderboard/fields',
} as const;

interface PlayingFieldResponse {
  id: string;
  name: string;
  lastGameId: string;
  location: { latitude: number; longitude: number };
  gamesCount: number;
}

export const fetchLeaderboardPage = async (to: number): Promise<LeaderboardPage> => {
  const { data } = await axiosInstance.get<ApiSuccess<LeaderboardPage>>(LEADERBOARD_ROUTES.page, { params: { to } });
  return data.data;
};

export const fetchPlayingFields = async ({ limit, radiusKm, center }: PlayingFieldsQuery): Promise<PlayingField[]> => {
  const params = center
    ? {
        limit,
        radius: radiusKm,
        longitude: center[0],
        latitude: center[1],
      }
    : { limit };
  const { data } = await axiosInstance.get<ApiSuccess<PlayingFieldResponse[]>>(LEADERBOARD_ROUTES.fields, { params });

  return data.data.map(({ id, name, lastGameId, location, gamesCount }) => ({
    id,
    name,
    lastGameId,
    lngLat: [location.longitude, location.latitude],
    gamesCount,
  }));
};
