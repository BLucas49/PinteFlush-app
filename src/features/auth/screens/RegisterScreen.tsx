import { Link } from '@react-navigation/native';
import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { AppInput, type AppInputRef } from '@/shared/components/AppInput';
import { Logo } from '@/shared/components/Logo';
import { useTheme } from '@/shared/hooks/useTheme';

import { useRegister } from '../hooks/useRegister';

const RegisterScreen = () => {
  const { colors } = useTheme();
  const {
    email,
    setEmail,
    emailError,
    password,
    setPassword,
    passwordError,
    firstName,
    setFirstName,
    firstNameError,
    lastName,
    setLastName,
    lastNameError,
    isSubmitting,
    error,
    submit,
  } = useRegister();
  const firstNameRef = useRef<AppInputRef>(null);
  const emailRef = useRef<AppInputRef>(null);
  const passwordRef = useRef<AppInputRef>(null);

  return (
    <View style={styles.main}>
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
            autoComplete="name"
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
          label="Mot de passe"
          value={password}
          setValue={setPassword}
          placeholder="Ex. UnSuperJeuDePokerEnAR"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          error={passwordError}
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          onSubmitEditing={submit}
        />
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
    </View>
  );
};

const styles = StyleSheet.create({
  container_name: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    gap: 10,
  },
  name_input: {
    flex: 1,
  },
  main: {
    flex: 1,
    padding: 15,
    paddingBottom: 100,
    paddingTop: 50,
    flexDirection: 'column',
    alignContent: 'center',
    justifyContent: 'space-between',
  },
  container_logo: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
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
