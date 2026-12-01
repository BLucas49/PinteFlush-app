import { Link } from '@react-navigation/native';
import { useRef } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { AppInput, type AppInputRef } from '@/shared/components/AppInput';
import { Logo } from '@/shared/components/Logo';
import { useTheme } from '@/shared/hooks/useTheme';

import CameraAccess from '../components/CameraAccess';
import TermsCheckbox from '../components/TermsCheckbox';
import { useRegister } from '../hooks/useRegister';
import { PASSWORD_MIN_LENGTH } from '../utils/validation';

const RegisterScreen = () => {
  const { colors } = useTheme();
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

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
        <Logo />
        <Text style={[styles.title, { color: colors.textPrimary }]}>Créer votre compte</Text>
        <View style={styles.form}>
          <View style={styles.container_name}>
            <AppInput
              label="Nom"
              value={lastName}
              setValue={setLastName}
              placeholder="Ex. DOE"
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
              placeholder="Ex. John"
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
            placeholder="Ex. john.doe@gmail.com"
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
            label={`Mot de passe (${PASSWORD_MIN_LENGTH} caractères min.)`}
            value={password}
            setValue={setPassword}
            placeholder="Ex. UnSuperJeuDePokerEnAR"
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
            label="Confirmation du mot de passe"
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
          {error && <Text style={{ color: colors.danger }}>{error}</Text>}
        </View>
        <View style={styles.container_validation}>
          <AppButton onPress={submit} loading={isSubmitting} disabled={isSubmitting} style={{ width: '100%' }}>
            Créer mon compte
          </AppButton>
          <View style={styles.container_delimiter}>
            <View style={[styles.line, { backgroundColor: colors.border }]} />
            <Text style={[styles.text, { color: colors.textSecondary }]}>Ou</Text>
            <View style={[styles.line, { backgroundColor: colors.border }]} />
          </View>

          <Link screen="Auth" params={{ screen: 'Login' }}>
            Se connecter
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container_name: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  name_input: {
    flex: 1,
  },
  main: {
    flexGrow: 1,
    padding: 15,
    paddingBottom: 50,
    paddingTop: 50,
    gap: 30,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 32,
    flexDirection: 'row',
    fontWeight: 600,
  },
  form: {
    gap: 25,
    flexDirection: 'column',
  },
  container_delimiter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 15,
  },
  line: {
    flex: 1,
    height: 2,
  },
  text: {
    fontSize: 15,
  },
  container_validation: {
    flexDirection: 'column',
    gap: 25,
    alignItems: 'center',
  },
});

export default RegisterScreen;
