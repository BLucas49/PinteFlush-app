import { formatEloDelta, formatGameDate, formatPlace, formatPlayersCount, formatWinnerName } from './formatGame';

describe('formatGame', () => {
  it('formate la date en « JJ MOIS. AAAA · HH:MM »', () => {
    const iso = new Date(2026, 9, 24, 20, 30).toISOString();
    expect(formatGameDate(iso)).toMatch(/^24 OCT\.? 2026 · 20:30$/);
  });

  it('formate la place', () => {
    expect(formatPlace(1)).toBe('1er');
    expect(formatPlace(3)).toBe('3e');
  });

  it("signe le gain d'élo", () => {
    expect(formatEloDelta(420)).toBe('+ 420');
    expect(formatEloDelta(-16)).toBe('− 16');
    expect(formatEloDelta(0)).toBe('0');
  });

  it('abrège le nom du vainqueur', () => {
    expect(
      formatWinnerName({
        id: 'u1',
        firstName: 'Jean',
        lastName: 'dupont',
      }),
    ).toBe('Jean D.');
    expect(
      formatWinnerName({
        id: 'u1',
        firstName: 'Jean',
        lastName: '',
      }),
    ).toBe('Jean');
  });

  it('accorde le nombre de joueurs', () => {
    expect(formatPlayersCount(1)).toBe('1 joueur');
    expect(formatPlayersCount(3)).toBe('3 joueurs');
  });
});
