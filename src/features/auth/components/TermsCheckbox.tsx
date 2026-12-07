import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Link } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

interface TermsCheckboxProps {
  checked: boolean;
  onToggle: () => void;
  error?: string | null;
}

const TermsCheckbox = ({ checked, onToggle, error }: TermsCheckboxProps) => {
  const { colors, spacing, typography } = useTheme();

  return (
    <View style={{ gap: spacing.xs }}>
      <View style={[styles.row, { gap: spacing.sm }]}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked }}
          accessibilityLabel="J'accepte les conditions générales d'utilisation"
          hitSlop={8}
          onPress={onToggle}
        >
          <MaterialCommunityIcons
            name={checked ? 'checkbox-marked' : 'checkbox-blank-outline'}
            size={24}
            color={error ? colors.danger : colors.actionPrimary}
          />
        </Pressable>
        <Text style={[typography.body, styles.label, { color: colors.textPrimary }]} onPress={onToggle}>
          {"J'accepte les "}
          <Link screen="Auth" params={{ screen: 'Terms' }} style={[styles.link, { color: colors.actionPrimary }]}>
            conditions générales d’utilisation
          </Link>
        </Text>
      </View>
      {error ? <Text style={[typography.caption, { color: colors.danger }]}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: { flex: 1 },
  link: { textDecorationLine: 'underline' },
});

export default TermsCheckbox;
