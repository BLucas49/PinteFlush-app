import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { ErrorState } from '@/shared/components/ErrorState';
import { LoadingState } from '@/shared/components/LoadingState';
import { useTheme } from '@/shared/hooks/useTheme';

import { useGameSummary } from '../hooks/useGameSummary';
import { GameSummaryCard } from './GameSummaryCard';

interface GameSummaryModalProps {
  /** Partie à afficher ; null = pop-up fermée. */
  gameId: string | null;
  onClose: () => void;
}

const BACKDROP_COLOR = 'rgba(0,0,0,0.45)';

/** Pop-up d'une partie terminée (tap sur un terrain de la carte). Tap en dehors pour fermer. */
export function GameSummaryModal({ gameId, onClose }: Readonly<GameSummaryModalProps>) {
  const { colors, radii, spacing } = useTheme();
  const { game, status, retry } = useGameSummary(gameId);

  const renderContent = () => {
    if (status === 'ready' && game) {
      return <GameSummaryCard game={game} />;
    }
    return (
      <View
        style={[
          styles.placeholder,
          {
            padding: spacing.md,
            borderRadius: radii.lg,
            backgroundColor: colors.surface,
          },
        ]}
      >
        {status === 'error' ? (
          <ErrorState message="Impossible de charger la partie." onRetry={retry} />
        ) : (
          <LoadingState label="Chargement de la partie…" />
        )}
      </View>
    );
  };

  return (
    <Modal visible={gameId !== null} transparent animationType="fade" onRequestClose={onClose}>
      <View style={[styles.root, { padding: spacing.lg }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fermer"
          style={[StyleSheet.absoluteFill, { backgroundColor: BACKDROP_COLOR }]}
          onPress={onClose}
        />
        {renderContent()}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
  },
  placeholder: { minHeight: 140 },
});
