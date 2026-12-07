import { axiosInstance } from '@/shared/lib/axios';
import { toUser, type UserResponse } from '@/shared/lib/user';
import type { ApiSuccess } from '@/shared/types/api.types';
import type { User } from '@/shared/types/user.types';

export const PROFILE_ROUTES = {
  me: '/auth/user/me',
  avatar: '/auth/user/me/avatar',
} as const;

/** Champs absents : inchangés. `bio: null` supprime la bio. */
export interface ProfileChanges {
  firstName?: string;
  lastName?: string;
  email?: string;
  bio?: string | null;
}

export const updateProfile = async (changes: ProfileChanges): Promise<User> => {
  const { data } = await axiosInstance.patch<ApiSuccess<UserResponse>>(PROFILE_ROUTES.me, changes);
  return toUser(data.data);
};

/** Envoie l'image en binaire brut (le back vérifie sa signature JPEG/PNG/WebP). */
export const uploadAvatar = async (image: Uint8Array, mimeType = 'image/jpeg'): Promise<User> => {
  const { data } = await axiosInstance.put<ApiSuccess<UserResponse>>(PROFILE_ROUTES.avatar, image, {
    headers: { 'Content-Type': mimeType },
  });
  return toUser(data.data);
};

export const deleteAvatar = async (): Promise<User> => {
  const { data } = await axiosInstance.delete<ApiSuccess<UserResponse>>(PROFILE_ROUTES.avatar);
  return toUser(data.data);
};

/**
 * Supprime définitivement le compte (mot de passe requis). Le back efface aussi les cookies de session.
 * Mot de passe incorrect : 403 (pas 401, qui déclencherait un renouvellement de session).
 */
export const deleteAccount = async (password: string): Promise<void> => {
  await axiosInstance.delete(PROFILE_ROUTES.me, { data: { password } });
};
