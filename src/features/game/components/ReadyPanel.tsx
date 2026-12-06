import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';

import { useTurnCountdown } from '../hooks/useTurnCountdown';
import type { RoomPlayer } from '../types/room.types';

interface ReadyPanelProps {
  players: RoomPlayer[];
  me: RoomPlayer | null;
  /** Inscrits attendus à la table. */
  expectedPlayers: number;
  /** Fin de l'attente des absents (timestamp ms), 0 si aucune. */
  startDeadlineAt: number;
  onReady: () => void;
}

const startHint = (seated: number, expected: number, secondsLeft: number): string => {
  if (seated >= expected) {
    return 'La partie démarre dès que tout le monde est prêt.';
  }
  if (secondsLeft > 0) {
    return `En attente des autres joueurs. Sans eux, la partie démarrera dans ${secondsLeft} s.`;
  }
  return 'La partie démarre dès que les joueurs présents sont prêts (2 minimum).';
};

/**
 * Attente à la table, après le lancement depuis la salle d'attente :
 * chacun place la table en réalité augmentée puis se déclare prêt.
 */
const ReadyPanel = ({ players, me, expectedPlayers, startDeadlineAt, onReady }: ReadyPanelProps) => {
  const { colors, spacing, typography } = useTheme();
  const canReady = me !== null && !me.ready;
  const secondsLeft = useTurnCountdown(startDeadlineAt);
  const expected = Math.max(expectedPlayers, players.length);

  return (
    <View
      style={[
        styles.container,
        {
          padding: spacing.sm,
          gap: spacing.sm,
        },
      ]}
    >
      <Text style={[typography.heading, { color: colors.textPrimary }]}>
        {`Joueurs à la table (${players.length}/${expected})`}
      </Text>
      {players.map((player) => (
        <View key={player.sessionId} style={styles.row}>
          <Text numberOfLines={1} style={[typography.body, styles.name, { color: colors.textPrimary }]}>
            {player.sessionId === me?.sessionId ? `${player.name} (vous)` : player.name}
          </Text>
          <Text style={[typography.caption, { color: player.ready ? colors.success : colors.textSecondary }]}>
            {player.ready ? 'Prêt' : 'En attente'}
          </Text>
        </View>
      ))}
      <Text style={[typography.caption, { color: colors.textSecondary }]}>
        {startHint(players.length, expected, secondsLeft)}
      </Text>
      <AppButton disabled={!canReady} onPress={onReady}>
        {canReady ? 'Je suis prêt' : 'En attente des autres joueurs…'}
      </AppButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    flexShrink: 1,
  },
});

export default ReadyPanel;
