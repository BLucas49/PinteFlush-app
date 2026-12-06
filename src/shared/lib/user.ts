import type { User } from '../types/user.types';

/** Profil renvoyé par le back (UserDetails : GET/PATCH /auth/user/me, PUT/DELETE /auth/user/me/avatar). */
export interface UserResponse {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  elo: number;
  bio: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

export const toUser = ({ id, email, firstName, lastName, elo, bio, avatarUrl }: UserResponse): User => ({
  id,
  email,
  firstName,
  lastName,
  elo,
  bio,
  avatarUrl,
});
