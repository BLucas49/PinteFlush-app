import type { CardId } from '@/features/ar';

import type { ServerCard } from '../types/room.types';

const VALUES: Record<string, string> = { T: '10' };
const SUITS: Record<string, string> = {
  s: 'spades',
  h: 'hearts',
  d: 'diamonds',
  c: 'clubs',
};

/** "As" → "A_spades", "Td" → "10_diamonds". */
export const toCardId = (card: ServerCard): CardId => {
  const [value = '', suit = ''] = card;
  return `${VALUES[value] ?? value}_${SUITS[suit] ?? suit}` as CardId;
};

export const toHand = (cards: ServerCard[]): [CardId, CardId] | null =>
  cards.length === 2 ? [toCardId(cards[0]), toCardId(cards[1])] : null;
