import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';

import { FIELDS_LIMIT, FIELDS_RADIUS_KM } from '../constants/FIELDS';
import { fetchPlayingFields } from '../services/leaderboardService';
import type { PlayingField } from '../types/leaderboard.types';
import type { UserLngLatState } from './useUserLngLat';

/**
 * Terrains des dernières parties autour de l'utilisateur.
 * Attend la fin de la demande de position : centrés sur elle si elle est connue, sans rayon sinon.
 */
export function usePlayingFields({ lngLat, resolved }: UserLngLatState) {
  const [fields, setFields] = useState<PlayingField[]>([]);
  // Seule la dernière requête lancée met à jour la carte
  const requestIdRef = useRef(0);

  const refresh = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    try {
      const result = await fetchPlayingFields({
        limit: FIELDS_LIMIT,
        radiusKm: FIELDS_RADIUS_KM,
        center: lngLat,
      });
      if (requestId === requestIdRef.current) {
        setFields(result);
      }
    } catch (error) {
      console.warn('Terrains indisponibles', error);
    }
  }, [lngLat]);

  useFocusEffect(
    useCallback(() => {
      if (resolved) {
        void refresh();
      }
    }, [resolved, refresh]),
  );

  return {
    fields,
    refresh,
  };
}
