import type { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';

import { useAuthStore } from '@/features/auth';
import { AppHeader } from '@/shared/components/AppHeader';
import { resolveAvatarUri } from '@/shared/utils/avatar';
import { getInitials } from '@/shared/utils/initials';

const MainHeader = ({ navigation }: BottomTabHeaderProps) => {
  const user = useAuthStore((s) => s.user);
  const initials = getInitials(user?.firstName ?? '', user?.lastName ?? '');

  return (
    <AppHeader
      initials={initials}
      avatarUri={resolveAvatarUri(user?.avatarUrl)}
      onProfilePress={() => navigation.navigate('Profile')}
    />
  );
};

export default MainHeader;
