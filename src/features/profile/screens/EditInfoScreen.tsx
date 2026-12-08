import { ScrollView, StyleSheet } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { KeyboardSafeView } from '@/shared/components/KeyboardSafeView';
import { useTheme } from '@/shared/hooks/useTheme';

import ProfileInfoForm from '../components/ProfileInfoForm';

const EditInfoScreen = () => {
  const { colors, spacing } = useTheme();
  const userId = useAuthStore((s) => s.user?.id);

  return (
    <KeyboardSafeView style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
      >
        <ProfileInfoForm key={userId} />
      </ScrollView>
    </KeyboardSafeView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
});

export default EditInfoScreen;
