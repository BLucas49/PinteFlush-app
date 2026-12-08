import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';

import { useTheme } from '@/shared/hooks/useTheme';
import { formatChips } from '@/shared/utils/chips';

import { PHASE_ENTERING, POT_BUMP_MS, POT_BUMP_SCALE } from '../constants/ANIMATIONS';
import { PHASE_LABELS } from '../constants/PHASES';
import type { GamePhase } from '../types/game.types';

interface PotDisplayProps {
  amount: number;
  phase: GamePhase;
}

const ICON_SIZE = 18;

const PotDisplay = ({ amount, phase }: PotDisplayProps) => {
  const { colors, radii, shadows, spacing, typography, isDark } = useTheme();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (amount > 0) {
      scale.set(
        withSequence(withTiming(POT_BUMP_SCALE, { duration: POT_BUMP_MS }), withTiming(1, { duration: POT_BUMP_MS })),
      );
    }
  }, [amount, scale]);

  const bumpStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <View
      accessible
      accessibilityLabel={`${PHASE_LABELS[phase]}, ${formatChips(amount)} jetons dans le pot`}
      style={[
        styles.container,
        isDark ? shadows.floatingDark : shadows.floatingLight,
        {
          backgroundColor: colors.surface,
          borderRadius: radii.md,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          gap: 2,
        },
      ]}
    >
      <Animated.Text key={phase} entering={PHASE_ENTERING} style={[typography.caption, { color: colors.accent }]}>
        {PHASE_LABELS[phase]}
      </Animated.Text>
      <Animated.View style={[styles.amount, { gap: spacing.xs }, bumpStyle]}>
        <MaterialCommunityIcons name="poker-chip" size={ICON_SIZE} color={colors.actionPrimary} />
        <Text style={[typography.heading, { color: colors.textPrimary }]}>{formatChips(amount)}</Text>
      </Animated.View>
      <Text
        numberOfLines={1}
        style={[
          styles.label,
          typography.caption,
          {
            color: colors.textSecondary,
            paddingHorizontal: spacing.xs,
          },
        ]}
      >
        jetons dans le pot
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
  },
  label: {
    textAlign: 'center',
  },
  amount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default PotDisplay;
