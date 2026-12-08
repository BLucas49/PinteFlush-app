import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Link } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';

interface AuthActionsProps {
  submitLabel: string;
  onSubmit: () => void;
  isSubmitting: boolean;
  /** Refus du serveur, affiché juste au-dessus du bouton. */
  error: string | null;
  question: string;
  linkLabel: string;
  linkScreen: 'Login' | 'Register';
}

const AuthActions = ({
  submitLabel,
  onSubmit,
  isSubmitting,
  error,
  question,
  linkLabel,
  linkScreen,
}: AuthActionsProps) => {
  const { colors, spacing, typography } = useTheme();

  return (
    <View style={{ gap: spacing.compact }}>
      {error ? (
        <View accessibilityLiveRegion="polite" style={[styles.error, { gap: spacing.sm }]}>
          <MaterialCommunityIcons name="alert-circle-outline" size={18} color={colors.danger} />
          <Text style={[typography.body, styles.errorText, { color: colors.danger }]}>{error}</Text>
        </View>
      ) : null}
      <AppButton
        onPress={onSubmit}
        loading={isSubmitting}
        disabled={isSubmitting}
        contentStyle={styles.button}
        labelStyle={styles.buttonLabel}
      >
        {submitLabel}
      </AppButton>
      <Text
        style={[
          typography.body,
          styles.footer,
          {
            color: colors.textSecondary,
            paddingVertical: spacing.compact,
          },
        ]}
      >
        {`${question} `}
        <Link screen="Auth" params={{ screen: linkScreen }} style={[styles.link, { color: colors.actionPrimary }]}>
          {linkLabel}
        </Link>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  error: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorText: { flex: 1 },
  button: { height: 52 },
  buttonLabel: { fontSize: 16 },
  footer: { textAlign: 'center' },
  link: { fontWeight: '700' },
});

export default AuthActions;
