import type { RankingEntry } from '../types/room.types';

export type GameOutcome = 'win' | 'lose';

/** Résultat du joueur local ; `null` s'il n'apparaît pas dans le classement. */
export const getOutcome = (ranking: RankingEntry[], sessionId: string | null): GameOutcome | null => {
  const me = ranking.find((entry) => entry.id === sessionId);
  if (!me) {
    return null;
  }
  return me.place === 1 ? 'win' : 'lose';
};
