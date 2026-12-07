import { axiosInstance } from '@/shared/lib/axios';
import type { ApiSuccess } from '@/shared/types/api.types';

import type { GameSummary, HistoryPage } from '../types/history.types';

export const HISTORY_ROUTES = {
  page: '/auth/history',
  game: (gameId: string) => `/auth/history/${encodeURIComponent(gameId)}`,
} as const;

export const fetchHistoryPage = async (to: number): Promise<HistoryPage> => {
  const { data } = await axiosInstance.get<ApiSuccess<HistoryPage>>(HISTORY_ROUTES.page, { params: { to } });
  return data.data;
};

export const fetchGameSummary = async (gameId: string): Promise<GameSummary> => {
  const { data } = await axiosInstance.get<ApiSuccess<GameSummary>>(HISTORY_ROUTES.game(gameId));
  return data.data;
};
