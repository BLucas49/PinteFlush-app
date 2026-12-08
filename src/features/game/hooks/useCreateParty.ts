import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

import { toAppError } from '@/shared/lib/errors';

import { createParty } from '../services/lobbyService';
import { getPlayerPosition } from '../services/locationService';

/** Crée la partie à la position du créateur puis ouvre sa salle d'attente. */
export const useCreateParty = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (name: string, players: number) => {
    setError(null);
    setLoading(true);
    try {
      const party = await createParty({
        name,
        players,
        location: await getPlayerPosition(),
      });
      navigation.navigate('App', {
        screen: 'WaitingRoom',
        params: { code: party.code },
      });
    } catch (e) {
      setError(toAppError(e).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    error,
    loading,
    submit,
  };
};
