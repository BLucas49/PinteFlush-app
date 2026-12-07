import type { LngLat } from '@maplibre/maplibre-react-native';
import { useEffect, useState } from 'react';

import { getUserLngLat } from '../services/userLocation';

export interface UserLngLatState {
  lngLat: LngLat | null;
  resolved: boolean;
}

export function useUserLngLat(): UserLngLatState {
  const [state, setState] = useState<UserLngLatState>({
    lngLat: null,
    resolved: false,
  });

  useEffect(() => {
    let active = true;
    void getUserLngLat()
      .catch((error: unknown) => {
        console.warn('Position indisponible', error);
        return null;
      })
      .then((lngLat) => {
        if (active) {
          setState({
            lngLat,
            resolved: true,
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
