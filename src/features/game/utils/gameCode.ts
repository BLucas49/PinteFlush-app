import { APP_URL_PREFIX } from '@/shared/constants/LINKING';

export const GAME_CODE_LENGTH = 6;

/** Même alphabet que le back : sans 0/O ni 1/I/L, faciles à confondre. */
const GAME_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const GAME_CODE_REGEX = new RegExp(`^[${GAME_CODE_ALPHABET}]{${GAME_CODE_LENGTH}}$`);
// Code en fin de texte : accepte le code seul ou le deep link « pinteflush://lobby/ABC234 »
const TRAILING_CODE_REGEX = new RegExp(`(?:^|[^A-Z0-9])([${GAME_CODE_ALPHABET}]{${GAME_CODE_LENGTH}})/?$`);

/** Majuscules, sans espaces : « abc 234 » → « ABC234 ». */
export const normalizeGameCode = (raw: string): string => raw.replace(/\s+/g, '').toUpperCase();

export const isGameCode = (code: string): boolean => GAME_CODE_REGEX.test(code);

/** Extrait le code d'un QR code scanné (code seul ou deep link), null si absent. */
export const extractGameCode = (data: string): string | null =>
  TRAILING_CODE_REGEX.exec(data.trim().toUpperCase())?.[1] ?? null;

/** Affichage en deux groupes : « ABC234 » → « ABC 234 ». */
export const formatGameCode = (code: string): string =>
  code.length === GAME_CODE_LENGTH ? `${code.slice(0, 3)} ${code.slice(3)}` : code;

/** Deep link qui ouvre l'app directement sur la salle d'attente de la partie. */
export const buildLobbyLink = (code: string): string => `${APP_URL_PREFIX}lobby/${code}`;
