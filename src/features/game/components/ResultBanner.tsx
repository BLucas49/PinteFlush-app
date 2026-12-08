import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { useTheme } from '@/shared/hooks/useTheme';
import { formatChipsLabel } from '@/shared/utils/chips';

import { RESULT_ENTERING, RESULT_EXITING } from '../constants/ANIMATIONS';
import type { HandResult, RoomPlayer } from '../types/room.types';

interface ResultBannerProps {
  result: HandResult;
  players: RoomPlayer[];
}

const ResultBanner = ({ result, players }: ResultBannerProps) => {
  const { colors, radii, shadows, spacing, typography, isDark } = useTheme();
  const nameOf = (id: string) => players.find((p) => p.sessionId === id)?.name ?? 'Un joueur';

  return (
    <Animated.View
      entering={RESULT_ENTERING}
      exiting={RESULT_EXITING}
      accessibilityRole="alert"
      style={[
        styles.container,
        isDark ? shadows.floatingDark : shadows.floatingLight,
        {
          backgroundColor: colors.surface,
          borderRadius: radii.md,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        },
      ]}
    >
      {result.winners.map((winner) => (
        <Text key={winner.id} style={[typography.action, styles.text, { color: colors.actionPrimary }]}>
          {`${nameOf(winner.id)} remporte ${formatChipsLabel(winner.amount)}${winner.handName ? ` (${winner.handName})` : ''}`}
        </Text>
      ))}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
  text: {
    textAlign: 'center',
  },
});

export default ResultBanner;
