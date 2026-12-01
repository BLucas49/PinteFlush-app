import { useCameraPermissions } from 'expo-camera';
import { useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';

import { toAppError } from '@/shared/lib/errors';

import { useAuthStore } from '../store/authStore';
import { validateEmail, validateName, validateNewPassword, validatePasswordConfirmation } from '../utils/validation';

const TERMS_ERROR = 'Tu dois accepter les CGU pour créer un compte.';
const CAMERA_ERROR = "L'accès à la caméra est nécessaire pour jouer en réalité augmentée.";

export const useRegister = () => {
  const signUp = useAuthStore((s) => s.signUp);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Les erreurs de champ ne s'affichent qu'après une première tentative
  const [showFieldErrors, setShowFieldErrors] = useState(false);

  const [cameraPermission, requestCameraPermission, getCameraPermission] = useCameraPermissions();
  const isCameraGranted = cameraPermission?.granted ?? false;
  // Refus définitif : seule l'app Réglages du téléphone peut encore accorder l'accès
  const canAskCamera = cameraPermission?.canAskAgain ?? true;

  // Au retour des Réglages, l'état de la permission a pu changer
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void getCameraPermission();
      }
    });
    return () => subscription.remove();
  }, [getCameraPermission]);

  const allowCamera = async () => {
    if (canAskCamera) {
      await requestCameraPermission();
    } else {
      await Linking.openSettings();
    }
  };

  const firstNameError = validateName(firstName, 'prénom');
  const lastNameError = validateName(lastName, 'nom');
  const emailError = validateEmail(email);
  const passwordError = validateNewPassword(password);
  const confirmationError = validatePasswordConfirmation(password, confirmation);
  const areFieldsValid = [firstNameError, lastNameError, emailError, passwordError, confirmationError].every(
    (fieldError) => fieldError === null,
  );

  const submit = async () => {
    if (isSubmitting) {
      return;
    }
    setShowFieldErrors(true);
    if (!areFieldsValid || !hasAcceptedTerms) {
      return;
    }
    let isCameraAllowed = isCameraGranted;
    // La demande système s'affiche directement à l'envoi, sans passer par le bouton
    if (!isCameraAllowed && canAskCamera) {
      isCameraAllowed = (await requestCameraPermission()).granted;
    }
    if (!isCameraAllowed) {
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
    hasAcceptedTerms,
    toggleTerms: () => setHasAcceptedTerms((value) => !value),
    isCameraGranted,
    canAskCamera,
    allowCamera,
    firstNameError: fieldError(firstNameError),
    lastNameError: fieldError(lastNameError),
    emailError: fieldError(emailError),
    passwordError: fieldError(passwordError),
    confirmationError: fieldError(confirmationError),
    termsError: fieldError(hasAcceptedTerms ? null : TERMS_ERROR),
    cameraError: fieldError(isCameraGranted ? null : CAMERA_ERROR),
    isSubmitting,
    error,
    submit,
  };
};
