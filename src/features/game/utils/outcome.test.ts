import type { RankingEntry } from '../types/room.types';
import { getOutcome } from './outcome';

const entry = (id: string, place: number): RankingEntry => ({
  id,
  userId: id,
  name: id,
  place,
  elo: 1000,
  eloDelta: 0,
});

const ranking = [entry('a', 1), entry('b', 2)];

describe('getOutcome', () => {
  it('gagne à la première place, perd sinon', () => {
    expect(getOutcome(ranking, 'a')).toBe('win');
    expect(getOutcome(ranking, 'b')).toBe('lose');
  });

  it('ne conclut rien pour un joueur absent du classement', () => {
    expect(getOutcome(ranking, 'z')).toBeNull();
    expect(getOutcome(ranking, null)).toBeNull();
  });
});
