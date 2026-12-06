import { getEnv } from '../config/env';
import { API_PREFIX } from '../constants/API';

/** URL complète d'un avatar à partir du chemin renvoyé par le back (relatif à /api). */
export const resolveAvatarUri = (avatarUrl: string | null | undefined): string | null =>
  avatarUrl ? `${getEnv().apiUrl}${API_PREFIX}${avatarUrl}` : null;
