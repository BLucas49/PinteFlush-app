import { create } from 'zustand';

import { AppError, toAppError } from '@/shared/lib/errors';
import type { User } from '@/shared/types/user.types';

import { type Credentials, fetchMe, login, logout, register, type RegisterPayload } from '../services/authService';
import { clearCachedUser, readCachedUser, saveCachedUser } from '../services/sessionCache';

export type AuthStatus = 'loading' | 'unauthenticated' | 'authenticated';

interface AuthState {
  status: AuthStatus;
  user: User | null;
  /** Au démarrage : restaure la session si les cookies sont encore valides. */
  bootstrap: () => Promise<void>;
  signIn: (credentials: Credentials) => Promise<void>;
  signUp: (payload: RegisterPayload) => Promise<void>;
  signOut: () => Promise<void>;
  /** Recharge le profil (l'Elo change après chaque partie). */
  refreshUser: () => Promise<void>;
  setUser: (user: User) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  status: 'loading',
  user: null,
  bootstrap: async () => {
    try {
      const user = await fetchMe();
      await saveCachedUser(user);
      set({
        status: 'authenticated',
        user,
      });
    } catch (e) {
      // Serveur injoignable : on garde la session (l'historique en cache reste consultable)
      const user = ['NETWORK', 'TIMEOUT'].includes(toAppError(e).code) ? await readCachedUser() : null;
      set({
        status: user ? 'authenticated' : 'unauthenticated',
        user,
      });
    }
  },
  signIn: async (credentials) => {
    await login(credentials);
    const user = await fetchMe();
    await saveCachedUser(user);
    set({
      status: 'authenticated',
      user,
    });
  },
  signUp: async (payload) => {
    await register(payload);
    try {
      await get().signIn({
        email: payload.email,
        password: payload.password,
      });
    } catch (e) {
      // Le compte existe déjà : un nouvel essai d'inscription serait refusé (email déjà utilisé)
      const { code, status } = toAppError(e);
      throw new AppError(
        code,
        'Compte créé, mais la connexion a échoué. Connecte-toi depuis l’écran de connexion.',
        status,
      );
    }
  },
  signOut: async () => {
    try {
      await logout();
    } catch {
      // Même si le back est injoignable, l'utilisateur doit être déconnecté localement
    } finally {
      get().clearSession();
    }
  },
  refreshUser: async () => {
    try {
      const user = await fetchMe();
      // La session a pu être fermée pendant la requête
      if (get().status === 'authenticated') {
        set({ user });
      }
    } catch {
      // Hors ligne : on garde le profil déjà chargé
    }
  },
  setUser: (user) => set({ user }),
  clearSession: () => {
    void clearCachedUser();
    set({
      status: 'unauthenticated',
      user: null,
    });
  },
}));
