import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { IconButton } from 'react-native-paper';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';
import { formatChips } from '@/shared/utils/chips';

interface RaiseControlsProps {
  /** Mise totale minimale (« relancer à »). */
  min: number;
  /** Mise totale maximale = tapis. */
  max: number;
  step: number;
  onConfirm: (amount: number) => void;
  onCancel: () => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const RaiseControls = ({ min, max, step, onConfirm, onCancel }: RaiseControlsProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  // Montant mémorisé pour un minimum donné : une relance adverse le réinitialise
  const [raise, setRaise] = useState({
    base: min,
    amount: min,
  });
  const amount = raise.base === min ? raise.amount : min;
  const isAllIn = amount >= max;

  const update = (value: number) =>
    setRaise({
      base: min,
      amount: clamp(value, min, max),
    });
  const iconStyle = {
    borderRadius: radii.md,
    margin: 0,
  };

  return (
    <View style={{ gap: spacing.sm }}>
      <View style={[styles.row, { gap: spacing.sm }]}>
        <IconButton
          mode="contained-tonal"
          icon="minus"
          style={iconStyle}
          disabled={amount <= min}
          accessibilityLabel="Diminuer la relance"
          onPress={() => update(amount - step)}
        />
        <View style={styles.amount}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>{isAllIn ? 'Tapis' : 'Relancer à'}</Text>
          <Text style={[typography.heading, { color: colors.textPrimary }]}>{formatChips(amount)}</Text>
        </View>
        <IconButton
          mode="contained-tonal"
          icon="plus"
          style={iconStyle}
          disabled={isAllIn}
          accessibilityLabel="Augmenter la relance"
          onPress={() => update(amount + step)}
        />
        <AppButton variant="secondary" disabled={isAllIn} onPress={() => update(max)}>
          Tapis
        </AppButton>
      </View>
      <View style={[styles.row, { gap: spacing.sm }]}>
        <AppButton variant="tonal" style={styles.action} onPress={onCancel}>
          Annuler
        </AppButton>
        <AppButton style={styles.action} onPress={() => onConfirm(amount)}>
          {isAllIn ? `Tapis ${formatChips(amount)}` : `Relancer à ${formatChips(amount)}`}
        </AppButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amount: {
    flex: 1,
    alignItems: 'center',
  },
  action: {
    flex: 1,
  },
});

export default RaiseControls;
