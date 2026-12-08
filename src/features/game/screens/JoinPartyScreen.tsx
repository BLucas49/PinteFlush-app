import { useRoute } from '@react-navigation/native';

import { BackLink } from '@/shared/components/BackLink';
import { ErrorState } from '@/shared/components/ErrorState';
import { LoadingState } from '@/shared/components/LoadingState';
import { PlaceholderScreen } from '@/shared/components/PlaceholderScreen';

import { useJoinParty } from '../hooks/useJoinParty';

const JoinPartyScreen = () => {
  // Jeton venu du scanner, de la saisie ou du deep link
  const { token } = useRoute().params as { token: string };
  const { error, retry } = useJoinParty(token);

  return (
    <PlaceholderScreen header={<BackLink label="Jouer" />} title="Rejoindre une partie">
      {error ? <ErrorState message={error} onRetry={retry} /> : <LoadingState label="Vérification de l’invitation…" />}
    </PlaceholderScreen>
  );
};

export default JoinPartyScreen;
