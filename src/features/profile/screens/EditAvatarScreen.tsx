import { ScrollView } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { useTheme } from '@/shared/hooks/useTheme';
import { getInitials } from '@/shared/utils/initials';

import AvatarEditor from '../components/AvatarEditor';

const EditAvatarScreen = () => {
  const { colors, spacing } = useTheme();
  const user = useAuthStore((s) => s.user);
  const initials = getInitials(user?.firstName ?? '', user?.lastName ?? '');

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <AvatarEditor initials={initials} />
    </ScrollView>
  );
};

export default EditAvatarScreen;
