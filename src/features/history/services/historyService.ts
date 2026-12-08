import AsyncStorage from '@react-native-async-storage/async-storage';

import { axiosInstance } from '@/shared/lib/axios';
import { toAppError } from '@/shared/lib/errors';
import type { ApiSuccess } from '@/shared/types/api.types';

import type { GameSummary, HistoryFilters, HistoryPage, Opponent } from '../types/history.types';

export const HISTORY_ROUTES = {
  page: '/auth/history',
  opponents: '/auth/history/opponents',
  game: (gameId: string) => `/auth/history/${encodeURIComponent(gameId)}`,
} as const;

// Cache propre à chaque compte : un autre utilisateur du téléphone ne voit pas cet historique
const cachePrefix = (userId: string) => `history:${userId}:`;

const OFFLINE_CODES = ['NETWORK', 'TIMEOUT', 'SERVER'];

/**
 * Réponse du serveur, mise en cache ; serveur injoignable : la dernière réponse connue.
 * Le cache est un confort : ses propres erreurs ne font pas échouer la lecture.
 */
const withCache = async <T>(key: string, request: () => Promise<T>): Promise<{ value: T; offline: boolean }> => {
  try {
    const value = await request();
    await AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => undefined);
    return {
      value,
      offline: false,
    };
  } catch (error) {
    if (OFFLINE_CODES.includes(toAppError(error).code)) {
      const cached = await AsyncStorage.getItem(key).catch(() => null);
      if (cached !== null) {
        return {
          value: JSON.parse(cached) as T,
          offline: true,
        };
      }
    }
    throw error;
  }
};

const get = async <T>(url: string, params?: object): Promise<T> => {
  const { data } = await axiosInstance.get<ApiSuccess<T>>(url, { params });
  return data.data;
};

export const fetchHistoryPage = async (
  userId: string,
  to: number,
  { result, opponentId }: HistoryFilters,
): Promise<HistoryPage> => {
  const params = {
    to,
    result: result === 'all' ? undefined : result,
    opponent: opponentId ?? undefined,
  };
  const key = `${cachePrefix(userId)}page:${result}:${opponentId ?? ''}:${to}`;
  const { value, offline } = await withCache(key, () => get<HistoryPage>(HISTORY_ROUTES.page, params));
  return offline
    ? {
        ...value,
        offline,
      }
    : value;
};

export const fetchOpponents = async (userId: string): Promise<Opponent[]> => {
  const { value } = await withCache(`${cachePrefix(userId)}opponents`, () =>
    get<{ opponents: Opponent[] }>(HISTORY_ROUTES.opponents),
  );
  return value.opponents;
};

export const fetchGameSummary = async (userId: string, gameId: string): Promise<GameSummary> => {
  const { value } = await withCache(`${cachePrefix(userId)}game:${gameId}`, () =>
    get<GameSummary>(HISTORY_ROUTES.game(gameId)),
  );
  return value;
};

/** À la suppression du compte : rien de son historique ne reste sur le téléphone. */
export const clearHistoryCache = async (userId: string): Promise<void> => {
  const keys = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(keys.filter((key) => key.startsWith(cachePrefix(userId))));
};
