export interface GameWinner {
  id: string;
  firstName: string;
  lastName: string;
}

export interface MyGameResult {
  place: number;
  eloDelta: number;
}

export interface GameSummary {
  id: string;
  name: string;
  endedAt: string;
  playersCount: number;
  winner: GameWinner | null;
  me: MyGameResult | null;
}

export type HistoryResult = 'all' | 'win' | 'loss';

export interface HistoryFilters {
  result: HistoryResult;
  /** null : tous les adversaires. */
  opponentId: string | null;
}

export type Opponent = GameWinner;

export interface HistoryPage {
  games: GameSummary[];
  total: number;
  prevTo: number | null;
  nextTo: number | null;
  /** Page relue du cache, le serveur étant injoignable. */
  offline?: boolean;
}
