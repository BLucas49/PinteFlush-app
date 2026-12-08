import * as Location from 'expo-location';

import { AppError } from '@/shared/lib/errors';

import type { Coordinates } from '../types/lobby.types';

/** Position GPS actuelle, avec demande de permission. Lève une AppError au message affichable. */
export const getPlayerPosition = async (): Promise<Coordinates> => {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) {
    throw new AppError('FORBIDDEN', 'Autorisez la localisation pour vérifier que les joueurs sont proches.');
  }
  try {
    const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return {
      latitude: coords.latitude,
      longitude: coords.longitude,
    };
  } catch {
    throw new AppError('UNKNOWN', 'Position introuvable : activez le GPS puis réessayez.');
  }
};
