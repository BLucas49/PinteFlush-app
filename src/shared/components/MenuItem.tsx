import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

interface MenuItemProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  description: string;
  onPress: () => void;
}

/** Ligne de menu cliquable : icône, libellé, description et chevron. */
export const MenuItem = ({ icon, title, description, onPress }: Readonly<MenuItemProps>) => {
  const { colors, radii, spacing, typography } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={description}
      style={({ pressed }) => [
        styles.row,
        {
          gap: spacing.compact,
          padding: spacing.md,
          borderRadius: radii.lg,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: pressed ? colors.surfaceViolet : colors.surface,
        },
      ]}
    >
      <View
        style={[
          styles.icon,
          {
            borderRadius: radii.md,
            backgroundColor: colors.surfaceViolet,
          },
        ]}
      >
        <MaterialCommunityIcons name={icon} size={22} color={colors.textSecondary} />
      </View>
      <View style={styles.texts}>
        <Text style={[typography.heading, { color: colors.textPrimary }]}>{title}</Text>
        <Text style={[typography.caption, { color: colors.textSecondary }]}>{description}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textSecondary} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
  },
});
