import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  App: NavigatorScreenParams<AppStackParamList> | undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  Terms: undefined;
};

export type MainTabParamList = {
  Lobby: undefined;
  History: undefined;
  Leaderboard: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Scanner: undefined;
  /** Salle d'attente d'une partie, aussi ouverte par le deep link pinteflush://lobby/<code>. */
  WaitingRoom: { code: string };
  /** `roomId` = code d'invitation de la partie. */
  Game: { roomId: string };
  GameOver: { roomId: string };
  HistoryMap: undefined;
  GameDetail: { gameId: string };
  PermissionsExplainer: undefined;
  Legal: undefined;
  Terms: undefined;
  EditAvatar: undefined;
  EditInfo: undefined;
  DeleteAccount: undefined;
  Preferences: undefined;
};

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
