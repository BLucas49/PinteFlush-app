import { Client, type Room } from '@colyseus/sdk';

import { getEnv } from '@/shared/config/env';

import type { HandResult, RankingEntry, ServerCard } from '../types/room.types';
import { fetchTableTicket } from './lobbyService';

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

/**
 * Rejoint la table de la partie `code` (code d'invitation = id de la room).
 * Le premier arrivé crée la room : le back la filtre par code (`filterBy(["code"])`).
 * Le ticket identifie le joueur : son nom et son siège viennent de son compte.
 */
export const joinGame = async (code: string): Promise<Room> => {
  const colyseus = getClient();
  colyseus.auth.token = await fetchTableTicket(code);
  return colyseus.joinOrCreate(GAME_ROOM_NAME, { code });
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
