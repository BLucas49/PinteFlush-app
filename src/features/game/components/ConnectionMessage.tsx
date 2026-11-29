import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';

interface ConnectionMessageProps {
  message: string;
  onRetry?: () => void;
}

/** Contenu du panneau tant que la connexion à la partie n'est pas établie. */
const ConnectionMessage = ({ message, onRetry }: ConnectionMessageProps) => {
  const { colors, spacing, typography } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          padding: spacing.sm,
          gap: spacing.sm,
        },
      ]}
    >
      <Text style={[typography.body, styles.text, { color: colors.textPrimary }]}>{message}</Text>
      {onRetry ? <AppButton onPress={onRetry}>Réessayer</AppButton> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
  },
  text: {
    textAlign: 'center',
  },
});

export default ConnectionMessage;
