import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { useAuthStore } from '@/features/auth';
import { GameHistoryList, GameSummaryModal } from '@/features/history';
import { EmptyState } from '@/shared/components/EmptyState';
import { ErrorState } from '@/shared/components/ErrorState';
import { LoadingState } from '@/shared/components/LoadingState';
import { SegmentedToggle, type SegmentedToggleOption } from '@/shared/components/SegmentedToggle';
import { useTheme } from '@/shared/hooks/useTheme';

import { LeaderboardPlayerRow } from '../components/LeaderboardPlayerRow';
import { PlayingFieldsMap } from '../components/PlayingFieldsMap';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { usePlayingFields } from '../hooks/usePlayingFields';
import { useUserLngLat } from '../hooks/useUserLngLat';

type ClubMode = 'leaderboard' | 'history';

const MODES = [
  {
    value: 'leaderboard',
    label: 'Classement',
    icon: 'trophy-outline',
  },
  {
    value: 'history',
    label: 'Historique',
    icon: 'history',
  },
] as const satisfies readonly [SegmentedToggleOption, SegmentedToggleOption];

const LeaderboardScreen = () => {
  const { colors, radii, spacing, typography } = useTheme();
  const [mode, setMode] = useState<ClubMode>('leaderboard');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const userId = useAuthStore((s) => s.user?.id);
  const userLocation = useUserLngLat();
  const { fields, refresh: refreshFields } = usePlayingFields(userLocation);
  const { players, me, total, hasMore, status, isRefreshing, isLoadingMore, refresh, loadMore } = useLeaderboard();

  const isMeInList = players.some((player) => player.id === me?.id);
  const showPinnedMe = me !== null && !isMeInList;

  const sectionTitle = [typography.heading, { color: colors.textPrimary }];
  const columnLabel = [typography.navigation, styles.columnLabel, { color: colors.textSecondary }];

  const onRefresh = () => {
    void refresh();
    void refreshFields();
  };

  const renderRanking = () => {
    if (status === 'loading') {
      return <LoadingState label="Chargement du classement…" />;
    }
    if (status === 'error') {
      return <ErrorState message="Impossible de charger le classement." onRetry={() => void refresh()} />;
    }
    return (
      <>
        <FlatList
          style={styles.root}
          data={players}
          keyExtractor={(player) => player.id}
          renderItem={({ item }) => <LeaderboardPlayerRow player={item} isCurrentUser={item.id === userId} />}
          showsVerticalScrollIndicator={false}
          onEndReached={hasMore ? () => void loadMore() : undefined}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={<EmptyState message="Aucun joueur classé pour l'instant." />}
          ListFooterComponent={
            isLoadingMore ? (
              <ActivityIndicator color={colors.actionPrimary} style={{ paddingVertical: spacing.compact }} />
            ) : undefined
          }
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              colors={[colors.actionPrimary]}
              tintColor={colors.actionPrimary}
            />
          }
        />
        {showPinnedMe && (
          <View
            style={[
              styles.pinned,
              {
                borderTopColor: colors.border,
                paddingTop: spacing.xs,
                gap: spacing.xs,
              },
            ]}
          >
            <LeaderboardPlayerRow player={me} isCurrentUser />
          </View>
        )}
      </>
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.root,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.sm,
            paddingBottom: spacing.md,
            gap: spacing.md,
          },
        ]}
      >
        <View style={styles.titleRow}>
          <Text accessibilityRole="header" style={[typography.title, { color: colors.textPrimary }]}>
            La vie du club
          </Text>
          <MaterialCommunityIcons name="cards-club-outline" size={26} color={colors.actionPrimary} />
        </View>

        <SegmentedToggle options={MODES} value={mode} onChange={(value) => setMode(value as ClubMode)} />

        {mode === 'history' && <GameHistoryList />}

        {mode === 'leaderboard' && (
          <>
            <View style={{ gap: spacing.sm }}>
              <Text accessibilityRole="header" style={sectionTitle}>
                Nos terrains de jeu
              </Text>
              <PlayingFieldsMap
                fields={fields}
                userLngLat={userLocation.lngLat}
                onFieldPress={(field) => setSelectedGameId(field.lastGameId)}
              />
            </View>

            <View style={[styles.root, { gap: spacing.sm }]}>
              <View style={styles.sectionHeader}>
                <Text accessibilityRole="header" style={sectionTitle}>
                  Le classement
                </Text>
                {status === 'ready' && total > 0 && (
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>
                    {total} joueur{total > 1 ? 's' : ''}
                  </Text>
                )}
              </View>

              <View
                style={[
                  styles.card,
                  {
                    padding: spacing.sm,
                    borderRadius: radii.lg,
                    borderColor: colors.border,
                    backgroundColor: colors.surface,
                  },
                ]}
              >
                <View
                  style={[
                    styles.columns,
                    {
                      paddingHorizontal: spacing.compact,
                      paddingVertical: spacing.sm,
                    },
                  ]}
                >
                  <Text style={columnLabel}>JOUEUR</Text>
                  <Text style={columnLabel}>POINTS</Text>
                </View>

                {renderRanking()}
              </View>
            </View>
          </>
        )}
      </View>

      <GameSummaryModal gameId={selectedGameId} onClose={() => setSelectedGameId(null)} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
  },
  columns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  columnLabel: {
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  pinned: { borderTopWidth: StyleSheet.hairlineWidth },
});

export default LeaderboardScreen;
