import { useRef } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AppInput, type AppInputRef } from '@/shared/components/AppInput';
import { Logo } from '@/shared/components/Logo';
import { useKeyboardVisible } from '@/shared/hooks/useKeyboardVisible';
import { useTheme } from '@/shared/hooks/useTheme';

import AuthActions from '../components/AuthActions';
import AuthLayout from '../components/AuthLayout';
import RoyalFlushFan from '../components/RoyalFlushFan';
import { useLogin } from '../hooks/useLogin';

/** En dessous de cette hauteur, l'éventail repousserait le bouton hors de l'écran. */
const FAN_MIN_SCREEN_HEIGHT = 640;

const LoginScreen = () => {
  const { colors, spacing, typography } = useTheme();
  const { email, setEmail, password, setPassword, emailError, passwordError, isSubmitting, error, submit } = useLogin();
  const passwordRef = useRef<AppInputRef>(null);
  const isKeyboardVisible = useKeyboardVisible();
  const { height } = useWindowDimensions();
  const showFan = !isKeyboardVisible && height >= FAN_MIN_SCREEN_HEIGHT;

  return (
    <AuthLayout>
      <Logo />
      {/* Masqué plutôt que démonté : l'animation ne rejoue pas à chaque fermeture du clavier */}
      <View style={!showFan && styles.hidden}>
        <RoyalFlushFan />
      </View>
      <Text accessibilityRole="header" style={[typography.title, { color: colors.textPrimary }]}>
        Connexion
      </Text>
      <View style={{ gap: spacing.md }}>
        <AppInput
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
          secureTextEntry
          autoCapitalize="none"
          autoComplete="current-password"
          error={passwordError}
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          onSubmitEditing={submit}
        />
      </View>
      <AuthActions
        submitLabel="Se connecter"
        onSubmit={submit}
        isSubmitting={isSubmitting}
        error={error}
        question="Pas encore de compte ?"
        linkLabel="Créer un compte"
        linkScreen="Register"
      />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  hidden: { display: 'none' },
});

export default LoginScreen;
