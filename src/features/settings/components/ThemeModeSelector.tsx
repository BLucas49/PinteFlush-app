import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';
import { useSettingsStore } from '@/shared/store/settingsStore';
import type { ThemeMode } from '@/shared/types/theme.types';

const OPTIONS: readonly { value: ThemeMode; label: string; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
  {
    value: 'light',
    label: 'Clair',
    icon: 'white-balance-sunny',
  },
  {
    value: 'dark',
    label: 'Sombre',
    icon: 'weather-night',
  },
  {
    value: 'system',
    label: 'Système',
    icon: 'monitor-cellphone',
  },
];

/** Choix du thème : clair, sombre ou celui du téléphone. */
const ThemeModeSelector = () => {
  const { colors, radii, spacing, typography } = useTheme();
  const themeMode = useSettingsStore((s) => s.themeMode);
  const setThemeMode = useSettingsStore((s) => s.setThemeMode);

  return (
    <View accessibilityRole="radiogroup" style={[styles.row, { gap: spacing.sm }]}>
      {OPTIONS.map((option) => {
        const selected = option.value === themeMode;
        const color = selected ? colors.actionPrimary : colors.textSecondary;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={`Thème ${option.label.toLowerCase()}`}
            onPress={() => setThemeMode(option.value)}
            style={({ pressed }) => [
              styles.option,
              {
                gap: spacing.xs,
                paddingHorizontal: spacing.sm,
                borderRadius: radii.md,
                borderWidth: selected ? 2 : 1,
                borderColor: selected ? colors.actionPrimary : colors.border,
                backgroundColor: pressed ? colors.surfaceViolet : colors.surface,
              },
            ]}
          >
            <MaterialCommunityIcons name={option.icon} size={18} color={color} />
            <Text numberOfLines={1} style={[typography.action, { color }]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
});

export default ThemeModeSelector;
