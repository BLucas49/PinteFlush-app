import type { LinkingOptions } from '@react-navigation/native';

import { APP_URL_PREFIX, DEEP_LINK_PATHS } from '@/shared/constants/LINKING';

import type { RootStackParamList } from './navigation.types';

/**
 * Deep links de l'app. pinteflush://lobby/ABC234 ouvre la salle d'attente de la partie ABC234,
 * avec l'accueil en dessous (bouton retour). Déconnecté : connexion d'abord, puis la salle
 * d'attente (voir UNSTABLE_routeNamesChangeBehavior dans RootNavigator).
 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [APP_URL_PREFIX],
  config: {
    screens: {
      App: {
        initialRouteName: 'MainTabs',
        screens: {
          WaitingRoom: {
            path: DEEP_LINK_PATHS.lobby,
            parse: { code: (code: string) => code.trim().toUpperCase() },
          },
        },
      },
    },
  },
};
