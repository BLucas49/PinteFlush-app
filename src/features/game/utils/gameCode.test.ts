import { buildLobbyLink, extractGameCode, formatGameCode, isGameCode, normalizeGameCode } from './gameCode';

describe('gameCode', () => {
  it('normalise la saisie', () => {
    expect(normalizeGameCode(' abc 234 ')).toBe('ABC234');
  });

  it("valide l'alphabet du back (sans 0, O, 1, I, L)", () => {
    expect(isGameCode('ABC234')).toBe(true);
    expect(isGameCode('ABC230')).toBe(false);
    expect(isGameCode('ABC23')).toBe(false);
  });

  it('extrait le code du deep link ou du code seul', () => {
    expect(extractGameCode(buildLobbyLink('RVR482'))).toBe('RVR482');
    expect(extractGameCode('pinteflush://lobby/rvr482/')).toBe('RVR482');
    expect(extractGameCode('RVR482')).toBe('RVR482');
  });

  it('refuse un QR code sans code valide', () => {
    expect(extractGameCode('https://example.com')).toBeNull();
    expect(extractGameCode('XRVR482')).toBeNull();
  });

  it('formate le code en deux groupes', () => {
    expect(formatGameCode('RVR482')).toBe('RVR 482');
  });

  it('construit le deep link de la salle d’attente', () => {
    expect(buildLobbyLink('RVR482')).toBe('pinteflush://lobby/RVR482');
  });
});
