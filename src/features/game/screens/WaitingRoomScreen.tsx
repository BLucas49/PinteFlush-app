import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuthStore } from '@/features/auth';
import { AppButton } from '@/shared/components/AppButton';
import { BackLink } from '@/shared/components/BackLink';
import { ErrorState } from '@/shared/components/ErrorState';
import { LoadingState } from '@/shared/components/LoadingState';
import { useTheme } from '@/shared/hooks/useTheme';

import { InviteCard } from '../components/InviteCard';
import { LobbyPlayerRow } from '../components/LobbyPlayerRow';
import { useLeaveParty } from '../hooks/useLeaveParty';
import { useWaitingRoom } from '../hooks/useWaitingRoom';

const MIN_PLAYERS_TO_START = 2;

const freeSeatsLabel = (free: number): string => {
  if (free <= 0) {
    return 'La table est complète';
  }
  return free === 1 ? '1 place encore disponible' : `${free} places encore disponibles`;
};

const WaitingRoomScreen = () => {
  const { colors, radii, spacing, typography } = useTheme();
  const { code } = useRoute().params as { code: string };
  const userId = useAuthStore((s) => s.user?.id);
  const { lobby, status, error, retry, start, starting, startError } = useWaitingRoom(code);
  const isHost = lobby?.members.some((m) => m.isCreator && m.id === userId) ?? false;
  const { confirmLeave, leaving, leaveError } = useLeaveParty(code, isHost);

  const renderContent = () => {
    if (status === 'error' && !lobby) {
      return <ErrorState message={error ?? 'Impossible de charger la partie.'} onRetry={retry} />;
    }
    if (!lobby) {
      return <LoadingState label="Chargement de la partie…" />;
    }

    const memberCount = lobby.members.length;
    const canStart = memberCount >= MIN_PLAYERS_TO_START;
    const card = {
      backgroundColor: colors.surface,
      borderRadius: radii.lg,
      padding: spacing.md,
    };

    return (
      <>
        <ScrollView
          contentContainerStyle={{
            gap: spacing.md,
            paddingBottom: spacing.md,
          }}
        >
          <View style={card}>
            <Text style={[typography.heading, { color: colors.textPrimary }]}>{lobby.name}</Text>
          </View>

          {memberCount < lobby.players && (
            <InviteCard code={lobby.code} partyName={lobby.name} memberCount={memberCount} />
          )}

          <View style={[styles.sectionHeader, { marginTop: spacing.sm }]}>
            <Text accessibilityRole="header" style={[typography.heading, { color: colors.textPrimary }]}>
              Les joueurs
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {memberCount} / {lobby.players} inscrits
            </Text>
          </View>

          <View
            style={[
              card,
              {
                gap: spacing.xs,
                padding: spacing.sm,
              },
            ]}
          >
            {lobby.members.map((member) => (
              <LobbyPlayerRow key={member.id} member={member} isMe={member.id === userId} />
            ))}
            <View
              style={[
                styles.freeSeats,
                {
                  gap: spacing.xs,
                  paddingVertical: spacing.sm,
                },
              ]}
            >
              <MaterialCommunityIcons name="account-plus-outline" size={16} color={colors.textSecondary} />
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {freeSeatsLabel(lobby.players - memberCount)}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.arHint,
              {
                backgroundColor: colors.surfaceViolet,
                borderRadius: radii.lg,
                padding: spacing.md,
                gap: spacing.compact,
              },
            ]}
          >
            <MaterialCommunityIcons name="scan-helper" size={20} color={colors.actionPrimary} />
            <View style={[styles.arText, { gap: spacing.xs }]}>
              <Text style={[typography.action, { color: colors.textPrimary }]}>Prêts pour la réalité augmentée</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                Gardez un espace dégagé autour de vous. La caméra s&apos;ouvrira au lancement de la partie.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View
          style={{
            paddingTop: spacing.sm,
            gap: spacing.xs,
          }}
        >
          {isHost && !canStart && (
            <Text style={[typography.caption, styles.center, { color: colors.textSecondary }]}>
              Invitez au moins un autre joueur pour lancer la partie.
            </Text>
          )}
          {!isHost && (
            <Text style={[typography.caption, styles.center, { color: colors.textSecondary }]}>
              Vous rejoindrez la table dès que l&apos;hôte aura lancé la partie.
            </Text>
          )}
          {(startError ?? leaveError) && (
            <Text style={[typography.caption, styles.center, { color: colors.danger }]}>
              {startError ?? leaveError}
            </Text>
          )}
          {isHost && (
            <AppButton
              icon="play-outline"
              disabled={!canStart || leaving || starting}
              loading={starting}
              onPress={() => void start()}
              contentStyle={[styles.buttonContent, { paddingVertical: spacing.sm }]}
              labelStyle={{ fontSize: 15 }}
            >
              {`Lancer à ${memberCount} joueurs`}
            </AppButton>
          )}
          <AppButton
            variant="ghost"
            icon="logout"
            onPress={confirmLeave}
            loading={leaving}
            disabled={leaving || starting}
          >
            Quitter la partie
          </AppButton>
        </View>
      </>
    );
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.root,
          {
            padding: spacing.lg,
            gap: spacing.md,
          },
        ]}
      >
        <BackLink label="Jouer" />
        <View style={{ gap: spacing.xs }}>
          <Text accessibilityRole="header" style={[typography.title, { color: colors.textPrimary }]}>
            Salle d&apos;attente
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            Tout le monde est là ? À vous de lancer.
          </Text>
        </View>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  freeSeats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arHint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  arText: { flex: 1 },
  center: { textAlign: 'center' },
  buttonContent: { flexDirection: 'row-reverse' },
});

export default WaitingRoomScreen;
