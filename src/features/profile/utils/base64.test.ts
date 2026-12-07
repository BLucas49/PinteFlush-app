import { base64ToBytes } from './base64';

describe('base64ToBytes', () => {
  it('décode les octets, y compris au-delà de 127', () => {
    expect(Array.from(base64ToBytes('/9j/'))).toEqual([0xff, 0xd8, 0xff]);
  });

  it('renvoie un tableau vide pour une chaîne vide', () => {
    expect(base64ToBytes('')).toHaveLength(0);
  });
});
