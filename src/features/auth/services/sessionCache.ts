import * as SecureStore from 'expo-secure-store';

import type { User } from '@/shared/types/user.types';

// Dernier profil connu, pour ouvrir l'app hors ligne ; le serveur reste seul juge de la session
const KEY = 'auth.user';

export const saveCachedUser = (user: User): Promise<void> =>
  SecureStore.setItemAsync(KEY, JSON.stringify(user)).catch(() => undefined);

export const readCachedUser = async (): Promise<User | null> => {
  try {
    const raw = await SecureStore.getItemAsync(KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
};

export const clearCachedUser = (): Promise<void> => SecureStore.deleteItemAsync(KEY).catch(() => undefined);
