import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/hooks/useTheme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export interface SelectOption<T> {
  value: T;
  label: string;
}

interface SelectFieldProps<T> {
  label: string;
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  icon?: IconName;
}

const BACKDROP_COLOR = 'rgba(0,0,0,0.45)';
const ICON_SIZE = 16;

export function SelectField<T>({ label, options, value, onChange, icon }: Readonly<SelectFieldProps<T>>) {
  const { colors, radii, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const selected = options.find((option) => option.value === value);

  const select = (next: T) => {
    setOpen(false);
    if (next !== value) {
      onChange(next);
    }
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label} : ${selected?.label ?? ''}`}
        accessibilityHint="Ouvre la liste des choix"
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          styles.trigger,
          {
            gap: spacing.xs,
            paddingHorizontal: spacing.compact,
            paddingVertical: spacing.sm,
            borderRadius: radii.md,
            borderColor: colors.border,
            backgroundColor: colors.surface,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
      >
        {icon && <MaterialCommunityIcons name={icon} size={ICON_SIZE} color={colors.textPrimary} />}
        <Text numberOfLines={1} style={[typography.action, styles.shrink, { color: colors.textPrimary }]}>
          {selected?.label ?? label}
        </Text>
        <MaterialCommunityIcons name="chevron-down" size={ICON_SIZE} color={colors.textPrimary} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.root}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fermer"
            style={[StyleSheet.absoluteFill, { backgroundColor: BACKDROP_COLOR }]}
            onPress={() => setOpen(false)}
          />
          <View
            style={[
              styles.sheet,
              {
                paddingTop: spacing.md,
                paddingBottom: insets.bottom + spacing.md,
                borderTopLeftRadius: radii.xl,
                borderTopRightRadius: radii.xl,
                backgroundColor: colors.surface,
              },
            ]}
          >
            <Text
              accessibilityRole="header"
              style={[
                typography.heading,
                {
                  color: colors.textPrimary,
                  paddingHorizontal: spacing.lg,
                  paddingBottom: spacing.sm,
                },
              ]}
            >
              {label}
            </Text>
            <FlatList
              data={options}
              keyExtractor={(option) => String(option.value)}
              renderItem={({ item }) => {
                const isSelected = item.value === value;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => select(item.value)}
                    style={({ pressed }) => [
                      styles.option,
                      {
                        paddingHorizontal: spacing.lg,
                        paddingVertical: spacing.compact,
                      },
                      (pressed || isSelected) && { backgroundColor: colors.surfaceViolet },
                    ]}
                  >
                    <Text
                      numberOfLines={1}
                      style={[
                        typography.body,
                        styles.shrink,
                        {
                          color: colors.textPrimary,
                          fontWeight: isSelected ? '700' : '400',
                        },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {isSelected && <MaterialCommunityIcons name="check" size={20} color={colors.actionPrimary} />}
                  </Pressable>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    maxWidth: '100%',
    borderWidth: StyleSheet.hairlineWidth,
  },
  shrink: { flexShrink: 1 },
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: { maxHeight: '70%' },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
