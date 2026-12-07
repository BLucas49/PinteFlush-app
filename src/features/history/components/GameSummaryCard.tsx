import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

import type { GameSummary } from '../types/history.types';
import { formatEloDelta, formatGameDate, formatPlace, formatPlayersCount, formatWinnerName } from '../utils/formatGame';

interface GameSummaryCardProps {
  game: GameSummary;
}

const ICON_SIZE = 16;

/** Carte d'une partie terminée : historique et pop-up de la carte des terrains. */
export function GameSummaryCard({ game }: Readonly<GameSummaryCardProps>) {
  const { colors, radii, spacing, typography } = useTheme();
  const { name, endedAt, playersCount, winner, me } = game;

  const date = formatGameDate(endedAt);
  const players = formatPlayersCount(playersCount);
  const winnerName = winner ? formatWinnerName(winner) : null;
  const isWinner = me?.place === 1;
  const deltaColor = me && me.eloDelta < 0 ? colors.danger : colors.actionPrimary;

  const accessibilityLabel = [
    name,
    date,
    winnerName ? `vainqueur ${winnerName}` : null,
    me ? `${formatPlace(me.place)} sur ${players}` : players,
    me ? `${formatEloDelta(me.eloDelta)} points` : null,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.card,
        {
          gap: spacing.sm,
          padding: spacing.md,
          borderRadius: radii.lg,
          borderColor: colors.border,
          backgroundColor: colors.surface,
        },
      ]}
    >
      <View style={styles.row}>
        <Text style={[typography.caption, styles.date, { color: colors.textSecondary }]}>{date}</Text>
        <Text style={[typography.caption, { color: colors.textSecondary }]}>Terminée</Text>
      </View>

      <View style={[styles.row, { gap: spacing.sm }]}>
        <Text numberOfLines={1} style={[typography.body, styles.name, { color: colors.textPrimary }]}>
          {name}
        </Text>
        {winnerName && (
          <View style={[styles.inline, styles.winner, { gap: spacing.xs }]}>
            <MaterialCommunityIcons name="trophy" size={ICON_SIZE} color={colors.gold} />
            <Text numberOfLines={1} style={[typography.action, styles.shrink, { color: colors.textPrimary }]}>
              {winnerName}
            </Text>
          </View>
        )}
      </View>

      <View style={[styles.separator, { backgroundColor: colors.border }]} />

      <View style={styles.row}>
        <View style={[styles.inline, { gap: spacing.xs }]}>
          <MaterialCommunityIcons
            name={isWinner ? 'trophy-outline' : 'account-group-outline'}
            size={ICON_SIZE}
            color={isWinner ? colors.gold : colors.textSecondary}
          />
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {me && <Text style={[styles.place, { color: colors.textPrimary }]}>{formatPlace(me.place)}</Text>}
            {me ? ` / ${players}` : players}
          </Text>
        </View>

        {me && (
          <Text style={[typography.heading, { color: deltaColor }]}>
            {formatEloDelta(me.eloDelta)}
            <Text style={[typography.caption, { color: colors.textSecondary }]}> pts</Text>
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: StyleSheet.hairlineWidth },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  name: {
    flex: 1,
    fontSize: 16,
  },
  winner: {
    flexShrink: 1,
    maxWidth: '50%',
  },
  shrink: { flexShrink: 1 },
  separator: { height: StyleSheet.hairlineWidth },
  place: { fontWeight: '700' },
});
