import { useState } from 'react';

import { useAuthStore } from '@/features/auth';
import { toAppError } from '@/shared/lib/errors';

import { type AvatarSource, pickAvatarImage } from '../services/avatarPicker';
import { deleteAvatar, uploadAvatar } from '../services/profileService';

type AvatarAction = 'upload' | 'delete' | null;

export const useAvatarEditor = () => {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const [pending, setPending] = useState<AvatarAction>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: Exclude<AvatarAction, null>, task: () => Promise<void>) => {
    if (pending) {
      return;
    }
    setError(null);
    setPending(action);
    try {
      await task();
    } catch (e) {
      setError(toAppError(e).message);
    } finally {
      setPending(null);
    }
  };

  const pick = (source: AvatarSource) =>
    run('upload', async () => {
      const image = await pickAvatarImage(source);
      if (image) {
        setUser(await uploadAvatar(image));
      }
    });

  const remove = () =>
    run('delete', async () => {
      setUser(await deleteAvatar());
    });

  return {
    avatarUrl: user?.avatarUrl ?? null,
    hasAvatar: Boolean(user?.avatarUrl),
    isUploading: pending === 'upload',
    isDeleting: pending === 'delete',
    isBusy: pending !== null,
    error,
    pickFromLibrary: () => void pick('library'),
    takePhoto: () => void pick('camera'),
    remove: () => void remove(),
  };
};
