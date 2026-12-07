import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';
import { formatChipsLabel } from '@/shared/utils/chips';

import type { HandResult, RoomPlayer } from '../types/room.types';

interface ResultBannerProps {
  result: HandResult;
  players: RoomPlayer[];
}

const ResultBanner = ({ result, players }: ResultBannerProps) => {
  const { colors, radii, shadows, spacing, typography, isDark } = useTheme();
  const nameOf = (id: string) => players.find((p) => p.sessionId === id)?.name ?? 'Un joueur';

  return (
    <View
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
    </View>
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
