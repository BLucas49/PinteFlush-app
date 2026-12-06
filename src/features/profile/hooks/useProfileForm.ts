import { type Dispatch, type SetStateAction, useState } from 'react';

import { useAuthStore, validateEmail, validateName } from '@/features/auth';
import { toAppError } from '@/shared/lib/errors';
import type { User } from '@/shared/types/user.types';

import { updateProfile } from '../services/profileService';
import { getProfileChanges, validateBio } from '../utils/validation';

const fieldsFrom = (user: User | null) => ({
  firstName: user?.firstName ?? '',
  lastName: user?.lastName ?? '',
  email: user?.email ?? '',
  bio: user?.bio ?? '',
});

export const useProfileForm = () => {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const [initial] = useState(() => fieldsFrom(user));
  const [firstName, setFirstName] = useState(initial.firstName);
  const [lastName, setLastName] = useState(initial.lastName);
  const [email, setEmail] = useState(initial.email);
  const [bio, setBio] = useState(initial.bio);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  // Les erreurs de champ ne s'affichent qu'après une première tentative
  const [showFieldErrors, setShowFieldErrors] = useState(false);

  const fields = {
    firstName,
    lastName,
    email,
    bio,
  };
  const changes = user ? getProfileChanges(fields, user) : {};
  const isDirty = Object.keys(changes).length > 0;

  const firstNameError = validateName(firstName, 'prénom');
  const lastNameError = validateName(lastName, 'nom');
  const emailError = validateEmail(email);
  const bioError = validateBio(bio);
  const areFieldsValid = [firstNameError, lastNameError, emailError, bioError].every((e) => e === null);

  const applyUser = (next: User) => {
    const nextFields = fieldsFrom(next);
    setFirstName(nextFields.firstName);
    setLastName(nextFields.lastName);
    setEmail(nextFields.email);
    setBio(nextFields.bio);
  };

  const submit = async () => {
    if (isSubmitting || !isDirty) {
      return;
    }
    setShowFieldErrors(true);
    setSuccess(null);
    if (!areFieldsValid) {
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      const updated = await updateProfile(changes);
      setUser(updated);
      applyUser(updated);
      setShowFieldErrors(false);
      setSuccess('Profil mis à jour.');
    } catch (e) {
      setError(toAppError(e).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /** Annule les modifications en cours. */
  const reset = () => {
    if (user) {
      applyUser(user);
    }
    setShowFieldErrors(false);
    setError(null);
    setSuccess(null);
  };

  // Toute saisie efface le message de succès précédent
  const withClear =
    (setter: Dispatch<SetStateAction<string>>): Dispatch<SetStateAction<string>> =>
    (value) => {
      setSuccess(null);
      setter(value);
    };

  const fieldError = (value: string | null) => (showFieldErrors ? value : null);

  return {
    firstName,
    setFirstName: withClear(setFirstName),
    lastName,
    setLastName: withClear(setLastName),
    email,
    setEmail: withClear(setEmail),
    bio,
    setBio: withClear(setBio),
    firstNameError: fieldError(firstNameError),
    lastNameError: fieldError(lastNameError),
    emailError: fieldError(emailError),
    // La limite de la bio est visible dès la saisie
    bioError,
    isDirty,
    isSubmitting,
    error,
    success,
    submit,
    reset,
  };
};
