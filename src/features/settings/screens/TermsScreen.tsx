import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

import { TERMS_SECTIONS, TERMS_UPDATED_AT } from '../constants/TERMS';

const TermsScreen = () => {
  const { colors, spacing, typography } = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {
          padding: spacing.md,
          gap: spacing.lg,
        },
      ]}
    >
      <Text style={[typography.caption, { color: colors.textSecondary }]}>
        Dernière mise à jour : {TERMS_UPDATED_AT}
      </Text>
      {TERMS_SECTIONS.map((section) => (
        <View key={section.title} style={{ gap: spacing.xs }}>
          <Text style={[typography.heading, { color: colors.textPrimary }]}>{section.title}</Text>
          <Text style={[typography.body, { color: colors.textPrimary }]}>{section.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { flexGrow: 1 },
});

export default TermsScreen;
