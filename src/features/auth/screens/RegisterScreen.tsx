import { Link } from '@react-navigation/native';
import { useRef } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, type TextInputInstance, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { AppInput } from '@/shared/components/Input';
import { useTheme } from '@/shared/hooks/useTheme';

import { useRegister } from '../hooks/useRegister';
import { PASSWORD_MIN_LENGTH } from '../utils/validation';

const RegisterScreen = () => {
  const { colors } = useTheme();
  const {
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
    firstNameError,
    lastNameError,
    emailError,
    passwordError,
    confirmationError,
    submitting,
    error,
    submit,
  } = useRegister();
  const lastNameRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmationRef = useRef<TextInputInstance>(null);

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: colors.textPrimary }]}>Créer un compte</Text>
        <View style={styles.form}>
          <View style={styles.row}>
            <View style={styles.flex}>
              <AppInput
                label="Prénom"
                value={firstName}
                setValue={setFirstName}
                placeholder="Ex. John"
                autoCapitalize="words"
                autoComplete="given-name"
                error={firstNameError}
                returnKeyType="next"
                onSubmitEditing={() => lastNameRef.current?.focus()}
              />
            </View>
            <View style={styles.flex}>
              <AppInput
                label="Nom"
                value={lastName}
                setValue={setLastName}
                placeholder="Ex. Doe"
                autoCapitalize="words"
                autoComplete="family-name"
                error={lastNameError}
                ref={lastNameRef}
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
              />
            </View>
          </View>
          <AppInput
            label="Email"
            value={email}
            setValue={setEmail}
            placeholder="Ex. john.doe@gmail.com"
            keyboard="email-address"
            autoCapitalize="none"
            autoComplete="email"
            error={emailError}
            ref={emailRef}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <AppInput
            label={`Mot de passe (${PASSWORD_MIN_LENGTH} caractères min.)`}
            value={password}
            setValue={setPassword}
            placeholder="Ex. UnSuperJeuDePokerEnAR"
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            error={passwordError}
            ref={passwordRef}
            returnKeyType="next"
            onSubmitEditing={() => confirmationRef.current?.focus()}
          />
          <AppInput
            label="Confirmation du mot de passe"
            value={confirmation}
            setValue={setConfirmation}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            error={confirmationError}
            ref={confirmationRef}
            returnKeyType="done"
            onSubmitEditing={submit}
          />
          {error && <Text style={{ color: colors.danger }}>{error}</Text>}
        </View>
        <View style={styles.container_validation}>
          <AppButton onPress={submit} loading={submitting} disabled={submitting} style={{ width: '100%' }}>
            Créer mon compte
          </AppButton>
          <View style={styles.container_delimiter}>
            <View style={[styles.line, { backgroundColor: colors.border }]} />
            <Text style={[styles.text, { color: colors.textSecondary }]}>Ou</Text>
            <View style={[styles.line, { backgroundColor: colors.border }]} />
          </View>

          <Link screen="Auth" params={{ screen: 'Login' }}>
            J’ai déjà un compte
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  main: {
    flexGrow: 1,
    padding: 15,
    paddingBottom: 50,
    paddingTop: 25,
    gap: 30,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 32,
    fontWeight: 600,
  },
  form: {
    gap: 25,
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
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
