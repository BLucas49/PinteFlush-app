import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../hooks/useTheme';
import { UserAvatar } from './UserAvatar';

interface AppHeaderProps {
  initials: string;
  /** URL complète de la photo de profil, initiales sinon. */
  avatarUri?: string | null;
  onProfilePress: () => void;
}

const AVATAR_SIZE = 40;
const LOGO_SIZE = 32;

export function AppHeader({ initials, avatarUri, onProfilePress }: Readonly<AppHeaderProps>) {
  const { colors, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + spacing.sm,
          paddingBottom: spacing.sm,
          paddingHorizontal: spacing.md,
          backgroundColor: colors.background,
        },
      ]}
    >
      <View style={[styles.brand, { gap: spacing.sm }]}>
        <Image
          source={require('../../../assets/images/LogoPinteFlush.png')}
          style={styles.logo}
          accessibilityIgnoresInvertColors
        />
        <Text style={[typography.heading, { color: colors.textPrimary }]}>PinteFlush</Text>
      </View>

      <Pressable
        onPress={onProfilePress}
        accessibilityRole="button"
        accessibilityLabel="Ouvrir mon profil"
        hitSlop={spacing.sm}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        <UserAvatar initials={initials} uri={avatarUri} size={AVATAR_SIZE} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    resizeMode: 'contain',
  },
});
