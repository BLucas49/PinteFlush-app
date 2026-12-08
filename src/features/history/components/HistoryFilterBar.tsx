import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

import type { HistoryFilters, HistoryResult, Opponent } from '../types/history.types';

const RESULTS: { value: HistoryResult; label: string }[] = [
  {
    value: 'all',
    label: 'Toutes',
  },
  {
    value: 'win',
    label: 'Victoires',
  },
  {
    value: 'loss',
    label: 'Défaites',
  },
];

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

function Chip({ label, selected, onPress }: Readonly<ChipProps>) {
  const { colors, radii, spacing, typography } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={spacing.xs}
      style={{
        paddingHorizontal: spacing.compact,
        paddingVertical: spacing.sm,
        borderRadius: radii.full,
        backgroundColor: selected ? colors.actionPrimary : colors.surfaceViolet,
      }}
    >
      <Text style={[typography.action, { color: selected ? colors.onAction : colors.textPrimary }]}>{label}</Text>
    </Pressable>
  );
}

interface HistoryFilterBarProps {
  filters: HistoryFilters;
  opponents: Opponent[];
  onChange: (filters: HistoryFilters) => void;
}

export function HistoryFilterBar({ filters, opponents, onChange }: Readonly<HistoryFilterBarProps>) {
  const { colors, spacing, typography } = useTheme();
  const selectOpponent = (opponentId: string | null) =>
    onChange({
      ...filters,
      opponentId,
    });

  return (
    <View style={{ gap: spacing.sm }}>
      <View style={[styles.row, { gap: spacing.sm }]}>
        {RESULTS.map(({ value, label }) => (
          <Chip
            key={value}
            label={label}
            selected={filters.result === value}
            onPress={() =>
              onChange({
                ...filters,
                result: value,
              })
            }
          />
        ))}
      </View>
      {opponents.length > 0 && (
        <View style={[styles.row, { gap: spacing.sm }]}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Contre</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
            <Chip label="Tous" selected={filters.opponentId === null} onPress={() => selectOpponent(null)} />
            {opponents.map(({ id, firstName, lastName }) => (
              <Chip
                key={id}
                label={`${firstName} ${lastName}`.trim()}
                selected={filters.opponentId === id}
                onPress={() => selectOpponent(id)}
              />
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
