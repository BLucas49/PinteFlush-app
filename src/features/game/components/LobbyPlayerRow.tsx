import { StyleSheet, Text, View } from 'react-native';

import { UserAvatar } from '@/shared/components/UserAvatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { resolveAvatarUri } from '@/shared/utils/avatar';
import { getInitials } from '@/shared/utils/initials';

import type { LobbyMember } from '../types/lobby.types';

const AVATAR_SIZE = 36;

interface LobbyPlayerRowProps {
  member: LobbyMember;
  isMe: boolean;
}

const roleLabel = (isMe: boolean, isCreator: boolean): string => {
  if (isMe && isCreator) {
    return 'Vous · Hôte';
  }
  if (isMe) {
    return 'Vous';
  }
  return isCreator ? 'Hôte' : 'Membre du club';
};

export const LobbyPlayerRow = ({ member, isMe }: LobbyPlayerRowProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  const fullName = `${member.firstName} ${member.lastName}`.trim();
  const role = roleLabel(isMe, member.isCreator);

  return (
    <View
      accessible
      accessibilityLabel={`${fullName}, ${role}, Elo ${member.elo}`}
      style={[
        styles.row,
        {
          gap: spacing.compact,
          padding: spacing.sm,
          borderRadius: radii.md,
          backgroundColor: isMe ? colors.surfaceViolet : 'transparent',
        },
      ]}
    >
      <UserAvatar
        initials={getInitials(member.firstName, member.lastName)}
        uri={resolveAvatarUri(member.avatarUrl)}
        size={AVATAR_SIZE}
      />
      <View style={styles.identity}>
        <Text numberOfLines={1} style={[typography.action, { color: colors.textPrimary }]}>
          {fullName}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary }]}>{role}</Text>
      </View>
      <Text style={[typography.caption, styles.elo, { color: colors.actionPrimary }]}>Elo {member.elo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  identity: { flex: 1 },
  elo: { fontWeight: '700' },
});
