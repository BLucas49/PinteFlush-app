import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SelectField, type SelectOption } from '@/shared/components/SelectField';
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
  const { spacing } = useTheme();

  const opponentOptions: SelectOption<string | null>[] = [
    {
      value: null,
      label: 'Tous les adversaires',
    },
    ...opponents.map(({ id, firstName, lastName }) => ({
      value: id,
      label: `${firstName} ${lastName}`.trim(),
    })),
  ];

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
        <SelectField
          label="Contre"
          icon="account-group-outline"
          options={opponentOptions}
          value={filters.opponentId}
          onChange={(opponentId) =>
            onChange({
              ...filters,
              opponentId,
            })
          }
        />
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
