import { createChips } from './chipRain';

describe('createChips', () => {
  const chips = createChips(40, 2000, 1500);

  it('répartit les jetons sur la largeur, du plus lointain au plus proche', () => {
    expect(chips).toHaveLength(40);
    expect(chips.every(({ x }) => x >= 0 && x <= 1)).toBe(true);
    expect(chips.filter(({ x }) => x < 0.5)).toHaveLength(20);
    expect(chips.map(({ size }) => size)).toEqual(chips.map(({ size }) => size).sort((a, b) => a - b));
  });

  it('reste identique d’un appel à l’autre', () => {
    expect(createChips(40, 2000, 1500)).toEqual(chips);
  });
});
