import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

import { useGeocoding } from '@/shared/hooks/useGeocoding';
import { toAppError } from '@/shared/lib/errors';

import { createParty } from '../services/lobbyService';

/** Géocode l'adresse, crée la partie puis ouvre sa salle d'attente. */
export const useCreateParty = () => {
  const navigation = useNavigation();
  const { coordinates, error: geocodingError, loading: geocoding, geocode, requestPermission } = useGeocoding();
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const submit = async (name: string, address: string, players: number) => {
    setCreateError(null);
    const location = await geocode(address);
    if (!location) {
      return;
    }
    setCreating(true);
    try {
      const party = await createParty({
        name,
        players,
        location,
      });
      navigation.navigate('App', {
        screen: 'WaitingRoom',
        params: { code: party.code },
      });
    } catch (e) {
      setCreateError(toAppError(e).message);
    } finally {
      setCreating(false);
    }
  };

  return {
    coordinates,
    error: createError ?? geocodingError,
    loading: geocoding || creating,
    requestPermission,
    submit,
  };
};
