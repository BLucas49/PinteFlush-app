import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { MenuItem } from '@/shared/components/MenuItem';
import { UserAvatar } from '@/shared/components/UserAvatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { resolveAvatarUri } from '@/shared/utils/avatar';
import { getInitials } from '@/shared/utils/initials';

const AVATAR_SIZE = 96;

const ProfileScreen = () => {
  const { colors, radii, spacing, typography } = useTheme();
  const navigation = useNavigation();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const refreshUser = useAuthStore((s) => s.refreshUser);
  const initials = getInitials(user?.firstName ?? '', user?.lastName ?? '');

  useFocusEffect(
    useCallback(() => {
      void refreshUser();
    }, [refreshUser]),
  );

  const confirmSignOut = () =>
    Alert.alert('Se déconnecter ?', 'Vous devrez saisir à nouveau vos identifiants.', [
      {
        text: 'Annuler',
        style: 'cancel',
      },
      {
        text: 'Se déconnecter',
        style: 'destructive',
        // Le navigateur racine bascule sur l'écran de connexion
        onPress: () => void signOut(),
      },
    ]);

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
          <>
            <Text style={[typography.body, styles.center, { color: colors.textSecondary }]}>{user.email}</Text>
            <View
              accessible
              accessibilityLabel={`Classement Elo : ${user.elo}`}
              style={[
                styles.elo,
                {
                  gap: spacing.xs,
                  marginTop: spacing.xs,
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.sm,
                  borderRadius: radii.md,
                  backgroundColor: colors.surfaceViolet,
                },
              ]}
            >
              <MaterialCommunityIcons name="trophy-outline" size={20} color={colors.actionPrimary} />
              <Text style={[typography.heading, { color: colors.textPrimary }]}>{`Elo ${user.elo}`}</Text>
            </View>
          </>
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

      <View style={{ gap: spacing.sm }}>
        <MenuItem
          icon="logout"
          title="Se déconnecter"
          description="Fermer la session sur cet appareil et les autres"
          onPress={confirmSignOut}
        />
        <MenuItem
          icon="account-remove-outline"
          title="Supprimer mon compte"
          description="Effacer définitivement votre profil et vos parties"
          onPress={() => navigation.navigate('App', { screen: 'DeleteAccount' })}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  identity: {
    alignItems: 'center',
  },
  elo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  center: {
    textAlign: 'center',
  },
});

export default ProfileScreen;
