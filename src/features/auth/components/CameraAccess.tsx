import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';

interface CameraAccessProps {
  granted: boolean;
  /** false après un refus définitif : il faut passer par les réglages du téléphone. */
  canAskAgain: boolean;
  onAllow: () => void;
  error?: string | null;
}

const CameraAccess = ({ granted, canAskAgain, onAllow, error }: CameraAccessProps) => {
  const { colors, radii, spacing, typography } = useTheme();

  return (
    <View
      style={[
        styles.box,
        {
          borderColor: error ? colors.danger : colors.border,
          borderRadius: radii.md,
          backgroundColor: colors.surface,
          padding: spacing.compact,
          gap: spacing.sm,
        },
      ]}
    >
      <View style={[styles.row, { gap: spacing.sm }]}>
        <MaterialCommunityIcons
          name={granted ? 'camera-outline' : 'camera-off-outline'}
          size={22}
          color={granted ? colors.actionPrimary : colors.textSecondary}
        />
        <Text style={[typography.body, styles.text, { color: colors.textPrimary }]}>
          {granted
            ? 'Accès à la caméra autorisé.'
            : 'PinteFlush a besoin de la caméra pour afficher la table en réalité augmentée et scanner les QR codes.'}
        </Text>
      </View>
      {granted ? null : (
        <AppButton variant="secondary" onPress={onAllow}>
          {canAskAgain ? 'Autoriser la caméra' : 'Ouvrir les réglages'}
        </AppButton>
      )}
      {error ? <Text style={[typography.caption, { color: colors.danger }]}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  box: { borderWidth: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: { flex: 1 },
});

export default CameraAccess;
