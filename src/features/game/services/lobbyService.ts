import { axiosInstance } from '@/shared/lib/axios';
import type { ApiSuccess } from '@/shared/types/api.types';

import type { Coordinates, CreatePartyPayload, Invitation, Party, PartyLobby } from '../types/lobby.types';

const GAME_ROUTES = {
  create: '/auth/games',
  join: '/auth/games/join',
  invitations: (code: string) => `/auth/games/${encodeURIComponent(code)}/invitations`,
  lobby: (code: string) => `/auth/games/${encodeURIComponent(code)}`,
  leave: (code: string) => `/auth/games/${encodeURIComponent(code)}/leave`,
  start: (code: string) => `/auth/games/${encodeURIComponent(code)}/start`,
  ticket: (code: string) => `/auth/games/${encodeURIComponent(code)}/ticket`,
} as const;

/** Crée la partie ; le créateur y est inscrit d'office. */
export const createParty = async (payload: CreatePartyPayload): Promise<Party> => {
  const { data } = await axiosInstance.post<ApiSuccess<Party>>(GAME_ROUTES.create, payload);
  return data.data;
};

/** Inscrit le joueur avec une invitation ; le back refuse s'il est trop loin des autres. */
export const joinParty = async (token: string, location: Coordinates): Promise<Party> => {
  const { data } = await axiosInstance.post<ApiSuccess<Party>>(GAME_ROUTES.join, {
    token,
    location,
  });
  return data.data;
};

/** Invitation à usage unique et de courte durée, pour une partie dont je suis membre. */
export const createInvitation = async (code: string): Promise<Invitation> => {
  const { data } = await axiosInstance.post<ApiSuccess<Invitation>>(GAME_ROUTES.invitations(code));
  return data.data;
};

/** Partie et joueurs inscrits, réservé aux inscrits (404 sinon). */
export const fetchLobby = async (code: string): Promise<PartyLobby> => {
  const { data } = await axiosInstance.get<ApiSuccess<PartyLobby>>(GAME_ROUTES.lobby(code));
  return data.data;
};

/**
 * Désinscrit le joueur, tant que la première main n'est pas distribuée (409 ensuite).
 * Le créateur qui part passe la main au joueur arrivé le plus tôt ; le dernier à partir supprime la partie.
 */
export const leaveParty = async (code: string): Promise<void> => {
  await axiosInstance.post(GAME_ROUTES.leave(code));
};

/** Lancement par l'hôte (2 inscrits minimum). Déjà lancée : renvoie simplement le lobby. */
export const startParty = async (code: string): Promise<PartyLobby> => {
  const { data } = await axiosInstance.post<ApiSuccess<PartyLobby>>(GAME_ROUTES.start(code));
  return data.data;
};

/**
 * Ticket d'accès à la table Colyseus (valable quelques minutes), pour un inscrit d'une partie lancée.
 * Les cookies de session ne sont pas lisibles par l'app : ce ticket les remplace sur le WebSocket.
 */
export const fetchTableTicket = async (code: string): Promise<string> => {
  const { data } = await axiosInstance.post<ApiSuccess<{ token: string }>>(GAME_ROUTES.ticket(code));
  return data.data.token;
};
