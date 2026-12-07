import { useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { toAppError } from '@/shared/lib/errors';

import { leaveParty } from '../services/lobbyService';

/** Quitter la salle d'attente : confirmation, désinscription côté back, puis retour à l'accueil. */
export const useLeaveParty = (code: string, isHost: boolean) => {
  const navigation = useNavigation();
  const [leaving, setLeaving] = useState(false);
  const [leaveError, setLeaveError] = useState<string | null>(null);

  const leave = useCallback(async () => {
    setLeaving(true);
    setLeaveError(null);
    try {
      await leaveParty(code);
      navigation.navigate('App', {
        screen: 'MainTabs',
        params: { screen: 'Lobby' },
      });
    } catch (e) {
      const error = toAppError(e);
      // Déjà désinscrit (ou partie supprimée) : il n'y a plus rien à quitter
      if (error.code === 'NOT_FOUND') {
        navigation.navigate('App', {
          screen: 'MainTabs',
          params: { screen: 'Lobby' },
        });
        return;
      }
      setLeaveError(error.message);
    } finally {
      setLeaving(false);
    }
  }, [code, navigation]);

  const confirmLeave = useCallback(() => {
    Alert.alert(
      'Quitter la partie ?',
      isHost
        ? "Vous ne serez plus inscrit. Le joueur arrivé le plus tôt deviendra l'hôte."
        : 'Vous ne serez plus inscrit à cette partie.',
      [
        {
          text: 'Rester',
          style: 'cancel',
        },
        {
          text: 'Quitter',
          style: 'destructive',
          onPress: () => void leave(),
        },
      ],
    );
  }, [isHost, leave]);

  return {
    confirmLeave,
    leaving,
    leaveError,
  };
};
