import { StyleSheet, Text, View } from 'react-native';

import { UserAvatar } from '@/shared/components/UserAvatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { resolveAvatarUri } from '@/shared/utils/avatar';
import { getInitials } from '@/shared/utils/initials';

import type { LeaderboardPlayer } from '../types/leaderboard.types';

interface LeaderboardPlayerRowProps {
  player: LeaderboardPlayer;
  isCurrentUser?: boolean;
}

const AVATAR_SIZE = 36;

export function LeaderboardPlayerRow({ player, isCurrentUser = false }: Readonly<LeaderboardPlayerRowProps>) {
  const { colors, radii, spacing, typography } = useTheme();
  const { rank, firstName, lastName, gamesPlayed, elo, avatarUrl } = player;

  const fullName = `${firstName} ${lastName}`;
  const rankColor = rank === 1 ? colors.gold : colors.textSecondary;
  const gamesLabel = `${gamesPlayed} partie${gamesPlayed > 1 ? 's' : ''}`;

  return (
    <View
      accessible
      accessibilityLabel={`${rank}e, ${fullName}${isCurrentUser ? ', vous' : ''}, ${elo} points, ${gamesLabel}`}
      style={[
        styles.row,
        {
          gap: spacing.compact,
          paddingVertical: spacing.compact,
          paddingHorizontal: spacing.compact,
          borderRadius: radii.md,
        },
        isCurrentUser && { backgroundColor: colors.surfaceViolet },
      ]}
    >
      <Text style={[typography.heading, styles.rank, { color: rankColor }]}>{rank}</Text>

      <UserAvatar initials={getInitials(firstName, lastName)} uri={resolveAvatarUri(avatarUrl)} size={AVATAR_SIZE} />

      <View style={styles.identity}>
        <View style={[styles.nameLine, { gap: spacing.sm }]}>
          <Text numberOfLines={1} style={[typography.body, styles.name, { color: colors.textPrimary }]}>
            {fullName}
          </Text>
          {isCurrentUser && (
            <Text style={[typography.navigation, styles.you, { color: colors.actionPrimary }]}>VOUS</Text>
          )}
        </View>
        <Text style={[typography.caption, { color: colors.textSecondary }]}>{gamesLabel}</Text>
      </View>

      <Text style={[typography.heading, styles.elo, { color: colors.textPrimary }]}>{elo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rank: {
    minWidth: 28,
    fontVariant: ['tabular-nums'],
  },
  identity: {
    flex: 1,
    minWidth: 0,
  },
  nameLine: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flexShrink: 1,
    fontWeight: '600',
  },
  you: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  elo: { fontVariant: ['tabular-nums'] },
});
