import { useIsFocused, useNavigation, useRoute } from '@react-navigation/native';
import { useCameraPermissions } from 'expo-camera';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ARTableView } from '@/features/ar';
import { BottomDrawer } from '@/shared/components/BottomDrawer';
import { PermissionGate } from '@/shared/components/PermissionGate';
import { useTheme } from '@/shared/hooks/useTheme';

import ConnectionMessage from '../components/ConnectionMessage';
import GameHeader from '../components/GameHeader';
import PlayerFooter from '../components/PlayerFooter';
import PlayerSeat from '../components/PlayerSeat';
import PotDisplay from '../components/PotDisplay';
import ReadyPanel from '../components/ReadyPanel';
import ResultBanner from '../components/ResultBanner';
import { useGameRoom } from '../hooks/useGameRoom';
import { useGameView } from '../hooks/useGameView';
import { useLeaveGameConfirmation } from '../hooks/useLeaveGameConfirmation';
import { useSyncARBoard } from '../hooks/useSyncARBoard';
import { useTurnCountdown } from '../hooks/useTurnCountdown';
import { useTurnDrawer } from '../hooks/useTurnDrawer';
import { useGameStore } from '../store/gameStore';

const GameScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const { spacing } = useTheme();
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  // roomId = code d'invitation de la partie, transmis par la salle d'attente
  const roomId = (useRoute().params as { roomId?: string } | undefined)?.roomId ?? '';

  const commands = useGameRoom(roomId, isFocused);
  const status = useGameStore((s) => s.status);
  const error = useGameStore((s) => s.error);
  const actionError = useGameStore((s) => s.actionError);
  const ranking = useGameStore((s) => s.ranking);
  const turnEndsAt = useGameStore((s) => s.snapshot?.turnEndsAt ?? 0);
  const view = useGameView(useTurnCountdown(turnEndsAt));

  const phase = view?.snapshot.phase;
  const inProgress = phase !== undefined && phase !== 'waiting' && phase !== 'finished';
  const leaveGame = useLeaveGameConfirmation(isFocused && inProgress);
  const [drawerOpen, setDrawerOpen] = useTurnDrawer(phase === 'waiting' || Boolean(view?.currentPlayer?.isMyTurn));
  useSyncARBoard(view?.snapshot.board ?? null);

  // Fin de partie : le classement arrive par le message "gameOver"
  useEffect(() => {
    if (ranking && isFocused) {
      navigation.navigate('App', {
        screen: 'GameOver',
        params: { roomId: useGameStore.getState().roomId ?? roomId },
      });
    }
  }, [ranking, isFocused, navigation, roomId]);

  // Le pot se place juste au-dessus du panneau, et les messages de l'AR juste au-dessus du pot
  const [drawerHeight, setDrawerHeight] = useState(0);
  const [potHeight, setPotHeight] = useState(0);
  const potBottom = drawerHeight + spacing.sm;

  const [leftOpponent, rightOpponent] = view?.opponents ?? [];

  const renderDrawerContent = () => {
    if (status === 'error' || status === 'disconnected') {
      return <ConnectionMessage message={error ?? 'Connexion à la partie perdue.'} onRetry={commands.retry} />;
    }
    if (!view) {
      return <ConnectionMessage message="Connexion à la partie…" />;
    }
    if (view.snapshot.phase === 'waiting') {
      return (
        <ReadyPanel
          players={view.snapshot.players}
          me={view.me}
          expectedPlayers={view.snapshot.expectedPlayers}
          startDeadlineAt={view.snapshot.startDeadlineAt}
          onReady={commands.ready}
        />
      );
    }
    if (!view.currentPlayer) {
      return null;
    }
    return (
      <PlayerFooter
        player={view.currentPlayer}
        actionError={actionError}
        onFold={commands.fold}
        onCheck={commands.check}
        onCall={commands.call}
        onRaise={commands.raise}
      />
    );
  };

  return (
    <View style={styles.container}>
      <GameHeader
        title={view?.info.title ?? 'Partie'}
        subtitle={view?.info.subtitle ?? 'Connexion…'}
        onBack={leaveGame}
      />
      <PermissionGate
        permission={permission}
        onRequest={requestPermission}
        message="La caméra est nécessaire pour afficher la table en réalité augmentée."
        actionLabel="Autoriser la caméra"
      >
        <View style={styles.table}>
          <ARTableView messageBottomInset={potBottom + potHeight + spacing.sm} controlsBottomInset={potBottom} />
          <View
            pointerEvents="box-none"
            style={[
              styles.opponents,
              {
                top: spacing.sm,
                paddingHorizontal: spacing.sm,
              },
            ]}
          >
            {leftOpponent ? <PlayerSeat {...leftOpponent} /> : <View />}
            {rightOpponent ? <PlayerSeat {...rightOpponent} /> : <View />}
          </View>
          {view && view.snapshot.phase !== 'waiting' ? (
            <View
              pointerEvents="box-none"
              style={[
                styles.pot,
                {
                  bottom: potBottom,
                  gap: spacing.sm,
                },
              ]}
              onLayout={(event) => setPotHeight(event.nativeEvent.layout.height)}
            >
              {view.lastResult ? <ResultBanner result={view.lastResult} players={view.snapshot.players} /> : null}
              <PotDisplay amount={view.snapshot.pot} phase={view.snapshot.phase} />
            </View>
          ) : null}
          <BottomDrawer open={drawerOpen} onOpenChange={setDrawerOpen} onVisibleHeightChange={setDrawerHeight}>
            {renderDrawerContent()}
          </BottomDrawer>
        </View>
      </PermissionGate>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  table: { flex: 1 },
  opponents: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  pot: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});

export default GameScreen;
