import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppInput, type AppInputRef } from '@/shared/components/AppInput';
import { Logo } from '@/shared/components/Logo';
import { useTheme } from '@/shared/hooks/useTheme';

import AuthActions from '../components/AuthActions';
import AuthLayout from '../components/AuthLayout';
import CameraAccess from '../components/CameraAccess';
import TermsCheckbox from '../components/TermsCheckbox';
import { useRegister } from '../hooks/useRegister';
import { PASSWORD_MIN_LENGTH } from '../utils/validation';

const RegisterScreen = () => {
  const { colors, spacing, typography } = useTheme();
  const {
    email,
    setEmail,
    emailError,
    password,
    setPassword,
    passwordError,
    confirmation,
    setConfirmation,
    confirmationError,
    firstName,
    setFirstName,
    firstNameError,
    lastName,
    setLastName,
    lastNameError,
    hasAcceptedTerms,
    toggleTerms,
    termsError,
    isCameraGranted,
    canAskCamera,
    allowCamera,
    cameraError,
    isSubmitting,
    error,
    submit,
  } = useRegister();
  const firstNameRef = useRef<AppInputRef>(null);
  const emailRef = useRef<AppInputRef>(null);
  const passwordRef = useRef<AppInputRef>(null);
  const confirmationRef = useRef<AppInputRef>(null);

  const passwordHint =
    password.length < PASSWORD_MIN_LENGTH
      ? `${password.length} / ${PASSWORD_MIN_LENGTH} caractères minimum`
      : 'Longueur suffisante';

  return (
    <AuthLayout>
      <Logo />
      <Text accessibilityRole="header" style={[typography.title, { color: colors.textPrimary }]}>
        Créer votre compte
      </Text>
      <View style={{ gap: spacing.md }}>
        <View style={styles.container_name}>
          <AppInput
            label="Nom"
            value={lastName}
            setValue={setLastName}
            placeholder="DOE"
            autoCapitalize="characters"
            autoComplete="family-name"
            error={lastNameError}
            style={styles.name_input}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => firstNameRef.current?.focus()}
          />
          <AppInput
            ref={firstNameRef}
            label="Prénom"
            value={firstName}
            setValue={setFirstName}
            placeholder="John"
            autoCapitalize="words"
            autoComplete="given-name"
            error={firstNameError}
            style={styles.name_input}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
        </View>
        <AppInput
          ref={emailRef}
          label="Email"
          value={email}
          setValue={setEmail}
          placeholder="john.doe@gmail.com"
          keyboard="email-address"
          autoCapitalize="none"
          autoComplete="email"
          error={emailError}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        <AppInput
          ref={passwordRef}
          label="Mot de passe"
          value={password}
          setValue={setPassword}
          hint={passwordHint}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          error={passwordError}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => confirmationRef.current?.focus()}
        />
        <AppInput
          ref={confirmationRef}
          label="Confirmer le mot de passe"
          value={confirmation}
          setValue={setConfirmation}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          error={confirmationError}
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          onSubmitEditing={submit}
        />
        <CameraAccess
          granted={isCameraGranted}
          canAskAgain={canAskCamera}
          onAllow={() => void allowCamera()}
          error={cameraError}
        />
        <TermsCheckbox checked={hasAcceptedTerms} onToggle={toggleTerms} error={termsError} />
      </View>
      <AuthActions
        submitLabel="Créer mon compte"
        onSubmit={submit}
        isSubmitting={isSubmitting}
        error={error}
        question="Déjà un compte ?"
        linkLabel="Se connecter"
        linkScreen="Login"
      />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  container_name: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  name_input: { flex: 1 },
});

export default RegisterScreen;
