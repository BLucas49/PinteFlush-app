import type { LinkingOptions } from '@react-navigation/native';

import { APP_URL_PREFIX, DEEP_LINK_PATHS } from '@/shared/constants/LINKING';

import type { RootStackParamList } from './navigation.types';

/**
 * Deep links de l'app. pinteflush://join/ABCD2345 rejoint la partie de cette invitation,
 * avec l'accueil en dessous (bouton retour). Déconnecté : connexion d'abord, puis
 * l'inscription (voir UNSTABLE_routeNamesChangeBehavior dans RootNavigator).
 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [APP_URL_PREFIX],
  config: {
    screens: {
      App: {
        initialRouteName: 'MainTabs',
        screens: {
          JoinParty: {
            path: DEEP_LINK_PATHS.invite,
            parse: { token: (token: string) => token.trim().toUpperCase() },
          },
        },
      },
    },
  },
};
