import type { LngLat } from '@maplibre/maplibre-react-native';

export interface LeaderboardPlayer {
  id: string;
  rank: number;
  firstName: string;
  lastName: string;
  elo: number;
  gamesPlayed: number;
  avatarUrl: string | null;
}

export interface LeaderboardPage {
  players: LeaderboardPlayer[];
  me: LeaderboardPlayer | null;
  total: number;
  nextTo: number | null;
}

export interface PlayingField {
  id: string;
  name: string;
  lastGameId: string;
  lngLat: LngLat;
  gamesCount: number;
}

export interface PlayingFieldsQuery {
  limit: number;
  radiusKm: number;
  center: LngLat | null;
}
