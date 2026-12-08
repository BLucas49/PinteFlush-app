export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Invitation {
  token: string;
  /** Secondes avant expiration. */
  expiresIn: number;
}

export interface Party {
  id: string;
  name: string;
  /** Code d'invitation à 6 caractères, aussi utilisé comme id de la room Colyseus. */
  code: string;
  /** Nombre maximum de places. */
  players: number;
  location: Coordinates;
  createdAt: string;
  /** Lancée par l'hôte : tous les inscrits rejoignent la table, le lobby est figé. */
  startedAt: string | null;
  endedAt: string | null;
}

export interface LobbyMember {
  id: string;
  firstName: string;
  lastName: string;
  elo: number;
  /** Chemin relatif à /api, null sans avatar. */
  avatarUrl: string | null;
  isCreator: boolean;
  joinedAt: string;
}

export interface PartyLobby extends Party {
  /** Le créateur en premier, puis par ordre d'arrivée. */
  members: LobbyMember[];
}

export interface CreatePartyPayload {
  name: string;
  players: number;
  location: Coordinates;
}
