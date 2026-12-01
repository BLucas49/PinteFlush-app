import { useState } from 'react';

import { toAppError } from '@/shared/lib/errors';

import { useAuthStore } from '../store/authStore';
import { validateEmail, validateName, validateNewPassword, validatePasswordConfirmation } from '../utils/validation';

export const useRegister = () => {
  const signUp = useAuthStore((s) => s.signUp);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Les erreurs de champ ne s'affichent qu'après une première tentative
  const [showFieldErrors, setShowFieldErrors] = useState(false);

  const firstNameError = validateName(firstName, 'prénom');
  const lastNameError = validateName(lastName, 'nom');
  const emailError = validateEmail(email);
  const passwordError = validateNewPassword(password);
  const confirmationError = validatePasswordConfirmation(password, confirmation);
  const isValid = [firstNameError, lastNameError, emailError, passwordError, confirmationError].every(
    (fieldError) => fieldError === null,
  );

  const submit = async () => {
    if (submitting) {
      return;
    }
    setShowFieldErrors(true);
    if (!isValid) {
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      // En cas de succès, RootNavigator bascule sur l'app (status 'authenticated')
      await signUp({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
      });
    } catch (e) {
      setError(toAppError(e).message);
      setSubmitting(false);
    }
  };

  const fieldError = (value: string | null) => (showFieldErrors ? value : null);

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    password,
    setPassword,
    confirmation,
    setConfirmation,
    firstNameError: fieldError(firstNameError),
    lastNameError: fieldError(lastNameError),
    emailError: fieldError(emailError),
    passwordError: fieldError(passwordError),
    confirmationError: fieldError(confirmationError),
    submitting,
    error,
    submit,
  };
};
