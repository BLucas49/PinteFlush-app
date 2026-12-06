import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';

import { type PermissionStatus, usePermissionsOverview } from '../hooks/usePermissionsOverview';

const STATUS_LABELS: Record<PermissionStatus, string> = {
  granted: 'Autorisée',
  denied: 'Refusée',
  undetermined: 'Non demandée',
  loading: '…',
};

/** Liste des permissions utilisées, leur raison et leur état actuel. */
const PermissionsInfo = () => {
  const { colors, radii, spacing, typography } = useTheme();
  const { items, openAppSettings } = usePermissionsOverview();

  const statusColor = (status: PermissionStatus) => {
    if (status === 'granted') {
      return colors.success;
    }
    if (status === 'denied') {
      return colors.danger;
    }
    return colors.textSecondary;
  };

  return (
    <View style={{ gap: spacing.compact }}>
      <View
        style={{
          borderRadius: radii.lg,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
        }}
      >
        {items.map((item, index) => (
          <View
            key={item.key}
            accessible
            accessibilityLabel={`${item.title} : ${STATUS_LABELS[item.status]}. ${item.description}`}
            style={[
              styles.row,
              {
                gap: spacing.compact,
                padding: spacing.md,
              },
              index > 0 && {
                borderTopWidth: StyleSheet.hairlineWidth,
                borderTopColor: colors.border,
              },
            ]}
          >
            <MaterialCommunityIcons name={item.icon} size={22} color={colors.textSecondary} />
            <View style={styles.texts}>
              <View style={[styles.titleRow, { gap: spacing.sm }]}>
                <Text style={[typography.action, styles.title, { color: colors.textPrimary }]}>{item.title}</Text>
                <Text style={[typography.caption, { color: statusColor(item.status) }]}>
                  {STATUS_LABELS[item.status]}
                </Text>
              </View>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>{item.description}</Text>
            </View>
          </View>
        ))}
      </View>
      <AppButton icon="cog-outline" variant="secondary" onPress={() => void openAppSettings()}>
        Gérer dans les réglages du téléphone
      </AppButton>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  texts: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },
});

export default PermissionsInfo;
