import {
  buildInviteLink,
  extractInviteToken,
  formatCountdown,
  formatInviteToken,
  isInviteToken,
  normalizeInviteToken,
} from './inviteToken';

describe('inviteToken', () => {
  it('normalise et valide la saisie', () => {
    expect(normalizeInviteToken(' abcd 2345 ')).toBe('ABCD2345');
    expect(isInviteToken('ABCD2345')).toBe(true);
    expect(isInviteToken('ABC234')).toBe(false);
    expect(isInviteToken('ABCD2340')).toBe(false);
  });

  it('extrait le jeton du deep link ou du jeton seul', () => {
    expect(extractInviteToken(buildInviteLink('ABCD2345'))).toBe('ABCD2345');
    expect(extractInviteToken('abcd2345')).toBe('ABCD2345');
  });

  it("refuse un QR code qui n'est pas une invitation", () => {
    expect(extractInviteToken('https://example.com/ABCD2345')).toBeNull();
    expect(extractInviteToken('pinteflush://lobby/ABC234')).toBeNull();
  });

  it('formate le jeton et le compte à rebours', () => {
    expect(formatInviteToken('ABCD2345')).toBe('ABCD 2345');
    expect(formatCountdown(65)).toBe('1:05');
  });
});
