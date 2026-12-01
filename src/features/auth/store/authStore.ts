import { create } from 'zustand';

import { AppError, toAppError } from '@/shared/lib/errors';
import type { User } from '@/shared/types/user.types';

import { type Credentials, fetchMe, login, logout, register, type RegisterPayload } from '../services/authService';

export type AuthStatus = 'loading' | 'unauthenticated' | 'authenticated';

interface AuthState {
  status: AuthStatus;
  user: User | null;
  /** Au démarrage : restaure la session si les cookies sont encore valides. */
  bootstrap: () => Promise<void>;
  /** Rejette avec une AppError si les identifiants sont refusés. */
  signIn: (credentials: Credentials) => Promise<void>;
  /** Crée le compte puis ouvre la session. Rejette avec une AppError en cas d'échec. */
  signUp: (payload: RegisterPayload) => Promise<void>;
  signOut: () => Promise<void>;
  /** Efface la session locale sans appeler le back (session expirée). */
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  status: 'loading',
  user: null,
  bootstrap: async () => {
    try {
      const user = await fetchMe();
      set({
        status: 'authenticated',
        user,
      });
    } catch {
      set({
        status: 'unauthenticated',
        user: null,
      });
    }
  },
  signIn: async (credentials) => {
    await login(credentials);
    const user = await fetchMe();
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
  clearSession: () =>
    set({
      status: 'unauthenticated',
      user: null,
    }),
}));
