import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../hooks/useTheme';

interface AppHeaderProps {
  initials: string;
  onProfilePress: () => void;
}

const AVATAR_SIZE = 40;
const LOGO_SIZE = 32;

export function AppHeader({ initials, onProfilePress }: AppHeaderProps) {
  const { colors, radii, spacing, typography } = useTheme();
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
        style={({ pressed }) => [
          styles.avatar,
          {
            borderRadius: radii.full,
            backgroundColor: colors.actionPrimary,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
      >
        <Text style={[typography.action, { color: colors.onAction }]}>{initials}</Text>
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
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
