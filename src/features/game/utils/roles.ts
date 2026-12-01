import type { PlayerRole } from '../types/game.types';
import type { RoomSnapshot } from '../types/room.types';

/** Rôles de la main en cours : D (donneur), SB, BB. En tête-à-tête le donneur est aussi petite blinde. */
export const getRoles = (snapshot: RoomSnapshot): Record<string, PlayerRole> => {
  const inHand = snapshot.players.filter((p) => p.inHand);
  const dealerIndex = inHand.findIndex((p) => p.sessionId === snapshot.dealerId);
  if (dealerIndex === -1 || inHand.length < 2) {
    return {};
  }

  const at = (offset: number) => inHand[(dealerIndex + offset) % inHand.length].sessionId;
  const headsUp = inHand.length === 2;
  const roles: Record<string, PlayerRole> = {};
  if (!headsUp) {
    roles[at(1)] = 'SB';
  }
  roles[at(headsUp ? 1 : 2)] = 'BB';
  roles[snapshot.dealerId] = 'D';
  return roles;
};
