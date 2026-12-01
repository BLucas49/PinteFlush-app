import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';

import { MAX_PLAYERS } from '../constants/GAME';
import type { RoomPlayer } from '../types/room.types';

interface ReadyPanelProps {
  players: RoomPlayer[];
  me: RoomPlayer | null;
  onReady: () => void;
}

/** TEMPORAIRE : phase d'attente dans l'écran de jeu, en attendant le branchement de WaitingRoomScreen. */
const ReadyPanel = ({ players, me, onReady }: ReadyPanelProps) => {
  const { colors, spacing, typography } = useTheme();
  const canReady = me !== null && !me.ready;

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
        {`Joueurs (${players.length}/${MAX_PLAYERS})`}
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
        La partie démarre quand tous les joueurs sont prêts (2 minimum).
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
