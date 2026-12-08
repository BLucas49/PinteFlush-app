/** Schéma des deep links, identique à `expo.scheme` dans app.json. */
export const APP_SCHEME = 'pinteflush';

export const APP_URL_PREFIX = `${APP_SCHEME}://`;

/** Chemins des deep links (sans le préfixe), partagés par la navigation et les liens générés. */
export const DEEP_LINK_PATHS = {
  invite: 'join/:token',
} as const;
