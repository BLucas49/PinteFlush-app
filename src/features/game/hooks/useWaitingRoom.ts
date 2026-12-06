import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';

import { toAppError } from '@/shared/lib/errors';

import { fetchLobby, joinParty, startParty } from '../services/lobbyService';
import type { PartyLobby } from '../types/lobby.types';

/** Le back ne pousse pas les arrivées ni le lancement : on relit le lobby à intervalle régulier. */
const REFRESH_INTERVAL_MS = 3_000;

type WaitingRoomStatus = 'loading' | 'ready' | 'error';

const toMessage = (error: unknown): string => {
  const appError = toAppError(error);
  return appError.code === 'NOT_FOUND' ? 'Cette partie est introuvable.' : appError.message;
};

/**
 * Inscrit le joueur à la partie (sans effet s'il l'est déjà, créateur compris),
 * puis charge et rafraîchit le lobby tant que l'écran est affiché.
 * Dès que l'hôte a lancé la partie, tout le monde est envoyé à la table.
 */
export const useWaitingRoom = (code: string) => {
  const navigation = useNavigation();
  const [lobby, setLobby] = useState<PartyLobby | null>(null);
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [status, setStatus] = useState<WaitingRoomStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  // L'inscription n'est faite qu'une fois pour ce code ; les rafraîchissements ne relisent que le lobby
  const joinedCode = useRef<string | null>(null);
  // Faux quand l'écran perd le focus : une réponse arrivée trop tard est ignorée
  const active = useRef(false);

  /** `silent` : rafraîchissement en tâche de fond, une erreur passagère garde le dernier lobby. */
  const load = useCallback(
    async (silent: boolean) => {
      try {
        if (joinedCode.current !== code) {
          await joinParty(code);
          joinedCode.current = code;
        }
        const next = await fetchLobby(code);
        if (active.current) {
          setLobby(next);
          setStatus('ready');
          setError(null);
        }
      } catch (e) {
        if (active.current && !silent) {
          setStatus('error');
          setError(toMessage(e));
        }
      }
    },
    [code],
  );

  useFocusEffect(
    useCallback(() => {
      active.current = true;
      void load(false);
      const interval = setInterval(() => {
        if (joinedCode.current === code) {
          void load(true);
        }
      }, REFRESH_INTERVAL_MS);

      return () => {
        active.current = false;
        clearInterval(interval);
      };
    }, [code, load]),
  );

  const startedAt = lobby?.startedAt ?? null;
  useEffect(() => {
    if (startedAt) {
      // replace : revenir en arrière depuis la table ramène à l'accueil, pas au lobby figé
      navigation.dispatch(StackActions.replace('Game', { roomId: code }));
    }
  }, [startedAt, code, navigation]);

  /** Réservé à l'hôte : le back refuse (403) pour les autres. */
  const start = useCallback(async () => {
    setStarting(true);
    setStartError(null);
    try {
      const next = await startParty(code);
      if (active.current) {
        setLobby(next);
      }
    } catch (e) {
      if (active.current) {
        setStartError(toAppError(e).message);
      }
    } finally {
      setStarting(false);
    }
  }, [code]);

  const retry = useCallback(() => {
    setStatus('loading');
    setError(null);
    void load(false);
  }, [load]);

  return {
    lobby,
    status,
    error,
    retry,
    start,
    starting,
    startError,
  };
};
