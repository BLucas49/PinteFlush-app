/** Doit correspondre à GAME_CONFIG côté back (src/rooms/GameRoom.ts). */
export const MAX_PLAYERS = 3;
export const TURN_DURATION_S = 30;

// Sous ce nombre de secondes, le timer passe en rouge
export const TURN_WARNING_S = 5;

// Le joueur qui doit jouer grossit puis revient à sa taille, en boucle
export const ACTIVE_SEAT_SCALE = 1.05;
export const ACTIVE_SEAT_PULSE_MS = 700;
