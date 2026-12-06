import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { useTheme } from '@/shared/hooks/useTheme';

import ProfileInfoForm from '../components/ProfileInfoForm';

const EditInfoScreen = () => {
  const { colors, spacing } = useTheme();
  const userId = useAuthStore((s) => s.user?.id);

  return (
    <KeyboardAvoidingView style={[styles.flex, { backgroundColor: colors.background }]} behavior="padding">
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
      >
        <ProfileInfoForm key={userId} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
});

export default EditInfoScreen;
