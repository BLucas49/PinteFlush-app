import { APP_URL_PREFIX } from '@/shared/constants/LINKING';

/** Doit correspondre au back (core/utils/invite.ts). */
export const INVITE_TOKEN_LENGTH = 8;

/** Même alphabet que le back : sans 0/O ni 1/I/L, faciles à confondre. */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const TOKEN = `[${ALPHABET}]{${INVITE_TOKEN_LENGTH}}`;
const TOKEN_REGEX = new RegExp(`^${TOKEN}$`);
// Jeton seul ou deep link « pinteflush://join/<jeton> »
const SCANNED_REGEX = new RegExp(`^(?:${APP_URL_PREFIX.toUpperCase()}JOIN/)?(${TOKEN})/?$`);

/** Majuscules, sans espaces : « abcd 2345 » → « ABCD2345 ». */
export const normalizeInviteToken = (raw: string): string => raw.replace(/\s+/g, '').toUpperCase();

export const isInviteToken = (token: string): boolean => TOKEN_REGEX.test(token);

/** Extrait le jeton d'un QR code scanné, null si ce n'est pas une invitation. */
export const extractInviteToken = (data: string): string | null =>
  SCANNED_REGEX.exec(data.trim().toUpperCase())?.[1] ?? null;

/** Affichage en deux groupes : « ABCD2345 » → « ABCD 2345 ». */
export const formatInviteToken = (token: string): string =>
  token.length === INVITE_TOKEN_LENGTH ? `${token.slice(0, 4)} ${token.slice(4)}` : token;

/** Deep link qui fait rejoindre la partie. */
export const buildInviteLink = (token: string): string => `${APP_URL_PREFIX}join/${token}`;

/** « 1:05 » */
export const formatCountdown = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
