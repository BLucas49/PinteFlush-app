import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { AppInput } from '@/shared/components/AppInput';
import { KeyboardSafeView } from '@/shared/components/KeyboardSafeView';
import { useTheme } from '@/shared/hooks/useTheme';

import { useDeleteAccount } from '../hooks/useDeleteAccount';

const CONSEQUENCES = [
  'Votre profil et votre photo sont effacés.',
  'Votre élo et votre historique de parties disparaissent.',
  "Dans un lobby que vous hébergez, le joueur arrivé le plus tôt devient l'hôte.",
];

const DeleteAccountScreen = () => {
  const { colors, radii, spacing, typography } = useTheme();
  const { password, setPassword, canSubmit, isSubmitting, error, confirmDelete } = useDeleteAccount();

  return (
    <KeyboardSafeView style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          gap: spacing.lg,
        }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={{
            gap: spacing.sm,
            padding: spacing.md,
            borderRadius: radii.lg,
            borderWidth: 1,
            borderColor: colors.danger,
            backgroundColor: colors.surface,
          }}
        >
          <Text style={[typography.heading, { color: colors.danger }]}>Action irréversible</Text>
          {CONSEQUENCES.map((line) => (
            <Text key={line} style={[typography.body, { color: colors.textPrimary }]}>
              {`• ${line}`}
            </Text>
          ))}
        </View>

        <AppInput
          label="Mot de passe"
          value={password}
          setValue={setPassword}
          placeholder="Confirmez avec votre mot de passe"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="current-password"
          returnKeyType="done"
          onSubmitEditing={confirmDelete}
          error={error}
        />

        <AppButton
          icon="delete-forever-outline"
          onPress={confirmDelete}
          disabled={!canSubmit}
          loading={isSubmitting}
          buttonColor={colors.danger}
        >
          Supprimer définitivement mon compte
        </AppButton>
      </ScrollView>
    </KeyboardSafeView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
});

export default DeleteAccountScreen;
