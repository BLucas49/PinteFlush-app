import { useNavigation } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { MenuItem } from '@/shared/components/MenuItem';
import { UserAvatar } from '@/shared/components/UserAvatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { resolveAvatarUri } from '@/shared/utils/avatar';
import { getInitials } from '@/shared/utils/initials';

const AVATAR_SIZE = 96;

const ProfileScreen = () => {
  const { colors, spacing, typography } = useTheme();
  const navigation = useNavigation();
  const user = useAuthStore((s) => s.user);
  const initials = getInitials(user?.firstName ?? '', user?.lastName ?? '');

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{
        padding: spacing.md,
        gap: spacing.lg,
      }}
    >
      <View style={[styles.identity, { gap: spacing.xs }]}>
        <UserAvatar initials={initials} uri={resolveAvatarUri(user?.avatarUrl)} size={AVATAR_SIZE} />
        <Text
          accessibilityRole="header"
          style={[
            typography.title,
            styles.center,
            {
              color: colors.textPrimary,
              marginTop: spacing.sm,
            },
          ]}
        >
          {user ? `${user.firstName} ${user.lastName}` : 'Mon profil'}
        </Text>
        {user && (
          <Text style={[typography.body, styles.center, { color: colors.textSecondary }]}>
            {user.email} · Elo {user.elo}
          </Text>
        )}
      </View>

      <View style={{ gap: spacing.sm }}>
        <MenuItem
          icon="account-circle-outline"
          title="Photo de profil"
          description="Changer ou supprimer ta photo"
          onPress={() => navigation.navigate('App', { screen: 'EditAvatar' })}
        />
        <MenuItem
          icon="card-account-details-outline"
          title="Mes informations"
          description="Nom, prénom, email et bio"
          onPress={() => navigation.navigate('App', { screen: 'EditInfo' })}
        />
        <MenuItem
          icon="tune-variant"
          title="Préférences"
          description="Thème, permissions et CGU"
          onPress={() => navigation.navigate('App', { screen: 'Preferences' })}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  identity: {
    alignItems: 'center',
  },
  center: {
    textAlign: 'center',
  },
});

export default ProfileScreen;
