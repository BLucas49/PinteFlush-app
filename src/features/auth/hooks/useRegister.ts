import { useState } from 'react';

import { toAppError } from '@/shared/lib/errors';

import { useAuthStore } from '../store/authStore';
import { validateEmail, validateName, validateNewPassword } from '../utils/validation';

export const useRegister = () => {
  const signUp = useAuthStore((s) => s.signUp);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Les erreurs de champ ne s'affichent qu'après une première tentative
  const [showFieldErrors, setShowFieldErrors] = useState(false);

  const firstNameError = validateName(firstName, 'prénom');
  const lastNameError = validateName(lastName, 'nom');
  const emailError = validateEmail(email);
  const passwordError = validateNewPassword(password);
  const isValid = firstNameError === null && lastNameError === null && emailError === null && passwordError === null;

  const submit = async () => {
    if (isSubmitting) {
      return;
    }
    setShowFieldErrors(true);
    if (!isValid) {
      return;
    }
    setIsSubmitting(true);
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
      setIsSubmitting(false);
    }
  };

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    password,
    setPassword,
    firstNameError: showFieldErrors ? firstNameError : null,
    lastNameError: showFieldErrors ? lastNameError : null,
    emailError: showFieldErrors ? emailError : null,
    passwordError: showFieldErrors ? passwordError : null,
    isSubmitting,
    error,
    submit,
  };
};
