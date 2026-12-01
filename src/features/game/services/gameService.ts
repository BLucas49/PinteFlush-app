import { Client, type Room } from '@colyseus/sdk';

import { getEnv } from '@/shared/config/env';

import type { HandResult, RankingEntry, ServerCard } from '../types/room.types';

export const GAME_ROOM_NAME = 'game_room';

/** Messages envoyés par le serveur. */
export interface ServerMessages {
  hand: { cards: ServerCard[] };
  showdown: HandResult;
  gameOver: RankingEntry[];
  error: { message: string };
}

let client: Client | null = null;

const getClient = (): Client => {
  client ??= new Client(getEnv().wsUrl);
  return client;
};

/** Rejoint la room `roomId`, ou en crée/rejoint une quelconque si `roomId` est vide (en attendant le lobby). */
export const joinGame = (roomId: string, name?: string): Promise<Room> => {
  const options = name ? { name } : {};
  return roomId ? getClient().joinById(roomId, options) : getClient().joinOrCreate(GAME_ROOM_NAME, options);
};

export const createGameCommands = (room: Room | null) => ({
  ready: () => room?.send('ready'),
  fold: () => room?.send('fold'),
  check: () => room?.send('check'),
  call: () => room?.send('call'),
  /** `amount` = mise totale visée sur ce tour (« relancer à »). */
  raise: (amount: number) => room?.send('raise', { amount }),
});

export type GameCommands = ReturnType<typeof createGameCommands>;
