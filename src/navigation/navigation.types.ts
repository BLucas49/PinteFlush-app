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
  Leaderboard: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Scanner: undefined;
  /** Inscription avec une invitation, aussi ouverte par le deep link pinteflush://join/<jeton>. */
  JoinParty: { token: string };
  /** Salle d'attente d'une partie, réservée aux inscrits. */
  WaitingRoom: { code: string };
  /** `roomId` = code d'invitation de la partie. */
  Game: { roomId: string };
  GameOver: { roomId: string };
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
