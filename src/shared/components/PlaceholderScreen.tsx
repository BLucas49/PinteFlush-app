import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/hooks/useTheme';

interface PlaceholderScreenProps extends PropsWithChildren {
  title: string;
  subtitle?: string;
  header?: ReactNode;
  centered?: boolean;
  /** Contenu défilant, pour les écrans de saisie. */
  scrollable?: boolean;
}

export function PlaceholderScreen({
  title,
  subtitle,
  header,
  centered = true,
  scrollable = false,
  children,
}: PlaceholderScreenProps) {
  const { colors, spacing, typography } = useTheme();
  const contentStyle = [
    centered && styles.centered,
    {
      padding: centered ? spacing.md : spacing.lg,
      gap: spacing.md,
    },
  ];
  const content = (
    <>
      {header && (
        <View
          style={{
            alignSelf: 'stretch',
            marginBottom: spacing.lg,
          }}
        >
          {header}
        </View>
      )}
      <View style={{ gap: spacing.xs }}>
        <Text accessibilityRole="header" style={[typography.title, { color: colors.textPrimary }]}>
          {title}
        </Text>
        {subtitle && <Text style={[typography.body, { color: colors.textSecondary }]}>{subtitle}</Text>}
      </View>
      {children}
    </>
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
      {scrollable ? (
        <ScrollView contentContainerStyle={[styles.grow, contentStyle]} keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.content, contentStyle]}>{content}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
  grow: { flexGrow: 1 },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
