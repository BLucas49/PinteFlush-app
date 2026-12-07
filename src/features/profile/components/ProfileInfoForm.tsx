import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { NAME_MAX_LENGTH } from '@/features/auth';
import { AppButton } from '@/shared/components/AppButton';
import { AppInput, type AppInputRef } from '@/shared/components/AppInput';
import { useTheme } from '@/shared/hooks/useTheme';

import { useProfileForm } from '../hooks/useProfileForm';
import { BIO_MAX_LENGTH } from '../utils/validation';

const ProfileInfoForm = () => {
  const { colors, spacing, typography } = useTheme();
  const {
    firstName,
    setFirstName,
    firstNameError,
    lastName,
    setLastName,
    lastNameError,
    email,
    setEmail,
    emailError,
    bio,
    setBio,
    bioError,
    isDirty,
    isSubmitting,
    error,
    success,
    submit,
    reset,
  } = useProfileForm();
  const firstNameRef = useRef<AppInputRef>(null);
  const emailRef = useRef<AppInputRef>(null);
  const bioRef = useRef<AppInputRef>(null);

  return (
    <View style={{ gap: spacing.md }}>
      <View style={[styles.row, { gap: spacing.sm }]}>
        <AppInput
          label="Nom"
          value={lastName}
          setValue={setLastName}
          autoCapitalize="characters"
          autoComplete="family-name"
          maxLength={NAME_MAX_LENGTH}
          error={lastNameError}
          style={styles.flex}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => firstNameRef.current?.focus()}
        />
        <AppInput
          ref={firstNameRef}
          label="Prénom"
          value={firstName}
          setValue={setFirstName}
          autoCapitalize="words"
          autoComplete="given-name"
          maxLength={NAME_MAX_LENGTH}
          error={firstNameError}
          style={styles.flex}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => emailRef.current?.focus()}
        />
      </View>
      <AppInput
        ref={emailRef}
        label="Email"
        value={email}
        setValue={setEmail}
        keyboard="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={emailError}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => bioRef.current?.focus()}
      />
      <View>
        <AppInput
          ref={bioRef}
          label="Bio"
          value={bio}
          setValue={setBio}
          placeholder="Ex. Roi du bluff le jeudi soir"
          multiline
          maxLength={BIO_MAX_LENGTH}
          error={bioError}
        />
        <Text style={[typography.caption, styles.counter, { color: colors.textSecondary }]}>
          {bio.length}/{BIO_MAX_LENGTH}
        </Text>
      </View>

      {error && <Text style={[typography.caption, { color: colors.danger }]}>{error}</Text>}
      {success && <Text style={[typography.caption, { color: colors.success }]}>{success}</Text>}

      <View style={[styles.row, { gap: spacing.sm }]}>
        {isDirty && (
          <AppButton variant="secondary" onPress={reset} disabled={isSubmitting} style={styles.flex}>
            Annuler
          </AppButton>
        )}
        <AppButton
          onPress={() => void submit()}
          loading={isSubmitting}
          disabled={!isDirty || isSubmitting}
          style={styles.flex}
        >
          Enregistrer
        </AppButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  flex: { flex: 1 },
  counter: {
    alignSelf: 'flex-end',
    marginTop: 4,
  },
});

export default ProfileInfoForm;
