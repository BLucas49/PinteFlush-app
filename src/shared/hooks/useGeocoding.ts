import * as Location from 'expo-location';
import { useCallback, useRef, useState } from 'react';

export type Coordinates = { latitude: number; longitude: number };

const PERMISSION_DENIED = 'Permission de localisation refusée';

export function useGeocoding() {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  // Une seule demande en cours à la fois (évite deux popups système successives)
  const pendingRequest = useRef<Promise<boolean> | null>(null);

  // Vérifie la permission et ne déclenche la popup système que si elle n'est pas encore accordée.
  // Renvoie directement le résultat : ne jamais relire un état React juste après l'avoir modifié.
  const requestPermission = useCallback((): Promise<boolean> => {
    const ask = async () => {
      try {
        const current = await Location.getForegroundPermissionsAsync();
        if (current.granted) {
          return true;
        }
        if (!current.canAskAgain) {
          return false;
        }
        const { granted } = await Location.requestForegroundPermissionsAsync();
        return granted;
      } finally {
        pendingRequest.current = null;
      }
    };
    pendingRequest.current ??= ask();
    return pendingRequest.current;
  }, []);

  const geocode = async (address: string): Promise<Coordinates | null> => {
    setLoading(true);
    setError(null);
    try {
      const granted = await requestPermission();
      if (!granted) {
        throw new Error(PERMISSION_DENIED);
      }
      const [result] = await Location.geocodeAsync(address);
      const found = result
        ? {
            latitude: result.latitude,
            longitude: result.longitude,
          }
        : null;
      if (!found) {
        setError('Adresse introuvable');
      }
      setCoordinates(found);
      return found;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'La géolocalisation a échoué');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const askPermissionEarly = useCallback(async () => {
    try {
      const granted = await requestPermission();
      setError(granted ? null : PERMISSION_DENIED);
    } catch {
      setError('La géolocalisation a échoué');
    }
  }, [requestPermission]);

  return {
    coordinates,
    error,
    loading,
    geocode,
    requestPermission: askPermissionEarly,
  };
}
