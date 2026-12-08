import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { KeyboardSafeView } from '@/shared/components/KeyboardSafeView';
import { useTheme } from '@/shared/hooks/useTheme';

const CONTENT_MAX_WIDTH = 440;

/** Cadre commun connexion / inscription : zones sûres, clavier, largeur de lecture. */
const AuthLayout = ({ children }: PropsWithChildren) => {
  const { spacing } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardSafeView>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + spacing.sm,
            paddingHorizontal: spacing.lg,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, { gap: spacing.lg }]}>{children}</View>
      </ScrollView>
    </KeyboardSafeView>
  );
};

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
  },
});

export default AuthLayout;
