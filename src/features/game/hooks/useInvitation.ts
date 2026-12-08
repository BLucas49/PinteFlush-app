import { useIsFocused } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';

import { toAppError } from '@/shared/lib/errors';

import { createInvitation } from '../services/lobbyService';

const TICK_MS = 1_000;

/**
 * Invitation à partager, avec son compte à rebours. Une nouvelle est demandée à l'expiration
 * et à chaque arrivée ou départ (`memberCount`), l'invitation précédente ayant pu servir.
 */
export const useInvitation = (code: string, memberCount: number) => {
  const isFocused = useIsFocused();
  const [token, setToken] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const renew = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    if (!isFocused) {
      return;
    }
    let active = true;
    let timer: ReturnType<typeof setInterval> | undefined;

    createInvitation(code)
      .then((invitation) => {
        if (!active) {
          return;
        }
        // Calculé depuis la durée restante : l'horloge du téléphone n'a pas à être juste
        const expiresAt = Date.now() + invitation.expiresIn * 1000;
        setToken(invitation.token);
        setSecondsLeft(invitation.expiresIn);
        setError(null);
        timer = setInterval(() => {
          const left = Math.max(Math.ceil((expiresAt - Date.now()) / 1000), 0);
          setSecondsLeft(left);
          if (left === 0) {
            clearInterval(timer);
            renew();
          }
        }, TICK_MS);
      })
      .catch((e: unknown) => {
        if (active) {
          setToken(null);
          setError(toAppError(e).message);
        }
      });

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [code, memberCount, version, isFocused, renew]);

  return {
    token: secondsLeft > 0 ? token : null,
    secondsLeft,
    error,
    renew,
  };
};
