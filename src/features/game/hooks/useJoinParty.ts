import { StackActions, useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';

import { toAppError } from '@/shared/lib/errors';

import { joinParty } from '../services/lobbyService';
import { getPlayerPosition } from '../services/locationService';

const INVALID_INVITE = 'Invitation invalide : demandez un nouveau QR code.';

/** Envoie ma position avec l'invitation, puis ouvre la salle d'attente. */
export const useJoinParty = (token: string) => {
  const navigation = useNavigation();
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const join = async () => {
      try {
        const party = await joinParty(token, await getPlayerPosition());
        if (active) {
          navigation.dispatch(StackActions.replace('WaitingRoom', { code: party.code }));
        }
      } catch (e) {
        if (active) {
          const appError = toAppError(e);
          setError(appError.code === 'NOT_FOUND' ? INVALID_INVITE : appError.message);
        }
      }
    };
    void join();
    return () => {
      active = false;
    };
  }, [token, attempt, navigation]);

  const retry = useCallback(() => {
    setError(null);
    setAttempt((value) => value + 1);
  }, []);

  return {
    error,
    retry,
  };
};
