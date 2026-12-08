import { useState } from 'react';
import { Alert } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { clearHistoryCache } from '@/features/history';
import { toAppError } from '@/shared/lib/errors';

import { deleteAccount } from '../services/profileService';

/** Suppression du compte : mot de passe, confirmation, puis retour à l'écran de connexion. */
export const useDeleteAccount = () => {
  const clearSession = useAuthStore((s) => s.clearSession);
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = password.length > 0 && !isSubmitting;

  const remove = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const userId = useAuthStore.getState().user?.id;
      await deleteAccount(password);
      if (userId) {
        await clearHistoryCache(userId).catch(() => undefined);
      }
      // Le navigateur racine bascule sur l'écran de connexion
      clearSession();
    } catch (e) {
      setError(toAppError(e).message);
      setIsSubmitting(false);
    }
  };

  const confirmDelete = () => {
    if (!canSubmit) {
      return;
    }
    Alert.alert(
      'Supprimer votre compte ?',
      'Votre profil, votre photo, votre élo et votre historique de parties seront effacés. Cette action est irréversible.',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => void remove(),
        },
      ],
    );
  };

  return {
    password,
    setPassword,
    canSubmit,
    isSubmitting,
    error,
    confirmDelete,
  };
};
