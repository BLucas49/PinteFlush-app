import type { Room } from '@colyseus/sdk';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useAuthStore } from '@/features/auth';
import { getEnv } from '@/shared/config/env';

import { createGameCommands, joinGame, type ServerMessages } from '../services/gameService';
import { useGameStore } from '../store/gameStore';
import { toSnapshot } from '../utils/snapshot';

// TEMPORAIRE : suivi de la connexion dans le terminal Metro
const log = (message: string, ...details: unknown[]) => console.warn(`[game] ${message}`, ...details);

const toMessage = (error: unknown): string =>
  error instanceof Error && error.message ? error.message : 'Impossible de rejoindre la partie.';

/**
 * Connexion à la room de jeu tant que `enabled` est vrai (écran affiché) ; alimente le store.
 * `roomId` vide : rejoint ou crée une room quelconque (en attendant le lobby).
 */
export const useGameRoom = (roomId: string, enabled: boolean) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [attempt, setAttempt] = useState(0);
  // Nom affiché aux autres joueurs. L'écran de jeu exige d'être connecté.
  const playerName = useAuthStore((s) => `${s.user?.firstName ?? ''} ${s.user?.lastName ?? ''}`.trim());

  useEffect(() => {
    if (!enabled) {
      return;
    }
    let cancelled = false;
    let joinedRoom: Room | null = null;
    const store = useGameStore.getState();
    store.setConnecting();
    log(`connexion à ${getEnv().wsUrl}, room ${roomId || '(joinOrCreate)'}…`);

    joinGame(roomId, playerName)
      .then((joined) => {
        if (cancelled) {
          void joined.leave();
          return;
        }
        log(`connecté à la room ${joined.roomId}, session ${joined.sessionId}`);
        joinedRoom = joined;
        setRoom(joined);
        store.setConnected(joined.roomId, joined.sessionId);

        joined.onStateChange((state) => useGameStore.getState().setSnapshot(toSnapshot(state)));
        if (joined.state) {
          store.setSnapshot(toSnapshot(joined.state));
        }
        joined.onMessage('hand', ({ cards }: ServerMessages['hand']) => useGameStore.getState().setHand(cards));
        joined.onMessage('showdown', (result: ServerMessages['showdown']) => useGameStore.getState().setResult(result));
        joined.onMessage('gameOver', (ranking: ServerMessages['gameOver']) =>
          useGameStore.getState().setRanking(ranking),
        );
        joined.onMessage('error', ({ message }: ServerMessages['error']) =>
          useGameStore.getState().setActionError(message),
        );
        joined.onLeave((code) => {
          log(`room quittée (code ${code})`);
          if (!cancelled) {
            useGameStore.getState().setDisconnected();
          }
        });
      })
      .catch((error: unknown) => {
        log('échec de connexion', error);
        if (!cancelled) {
          store.setError(toMessage(error));
        }
      });

    return () => {
      cancelled = true;
      setRoom(null);
      void joinedRoom?.leave();
    };
  }, [roomId, playerName, enabled, attempt]);

  const commands = useMemo(() => createGameCommands(room), [room]);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    ...commands,
    retry,
  };
};
