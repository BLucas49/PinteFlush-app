import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/shared/components/EmptyState';
import { ErrorState } from '@/shared/components/ErrorState';
import { LoadingState } from '@/shared/components/LoadingState';
import { useTheme } from '@/shared/hooks/useTheme';

import { useGameHistory } from '../hooks/useGameHistory';
import type { GameSummary } from '../types/history.types';
import { GameSummaryCard } from './GameSummaryCard';
import { HistoryFilterBar } from './HistoryFilterBar';

interface PageButtonProps {
  label: string;
  icon: 'chevron-left' | 'chevron-right';
  iconPosition: 'start' | 'end';
  disabled: boolean;
  onPress: () => void;
}

function PageButton({ label, icon, iconPosition, disabled, onPress }: Readonly<PageButtonProps>) {
  const { colors, spacing, typography } = useTheme();
  const color = disabled ? colors.border : colors.actionPrimary;
  const iconNode = <MaterialCommunityIcons name={icon} size={18} color={color} />;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={spacing.sm}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pageButton,
        {
          padding: spacing.sm,
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      {iconPosition === 'start' && iconNode}
      <Text style={[typography.action, { color }]}>{label}</Text>
      {iconPosition === 'end' && iconNode}
    </Pressable>
  );
}

export function GameHistoryList() {
  const { colors, spacing, typography } = useTheme();
  const {
    filters,
    setFilters,
    opponents,
    isOffline,
    games,
    total,
    page,
    pageCount,
    hasPrev,
    hasNext,
    status,
    isPageLoading,
    isRefreshing,
    goPrev,
    goNext,
    retry,
    refresh,
  } = useGameHistory();
  const listRef = useRef<FlatList<GameSummary>>(null);

  useEffect(() => {
    listRef.current?.scrollToOffset({
      offset: 0,
      animated: false,
    });
  }, [page]);

  const renderContent = () => {
    if (status === 'loading') {
      return <LoadingState label="Chargement de vos parties…" />;
    }
    if (status === 'error') {
      return <ErrorState message="Impossible de charger vos parties." onRetry={() => void retry()} />;
    }
    return (
      <FlatList
        ref={listRef}
        data={games}
        keyExtractor={(game) => game.id}
        renderItem={({ item }) => <GameSummaryCard game={item} />}
        contentContainerStyle={{
          gap: spacing.compact,
          paddingBottom: spacing.md,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            message={
              filters.result === 'all' && filters.opponentId === null
                ? "Vous n'avez pas encore terminé de partie."
                : 'Aucune partie ne correspond à ces filtres.'
            }
          />
        }
        ListFooterComponent={
          pageCount > 1 ? (
            <View style={styles.pagination}>
              <PageButton
                label="Précédent"
                icon="chevron-left"
                iconPosition="start"
                disabled={!hasPrev || isPageLoading}
                onPress={() => void goPrev()}
              />
              {isPageLoading ? (
                <ActivityIndicator color={colors.actionPrimary} />
              ) : (
                <Text
                  accessibilityLabel={`Page ${page} sur ${pageCount}`}
                  style={[typography.caption, { color: colors.textSecondary }]}
                >
                  {page} / {pageCount}
                </Text>
              )}
              <PageButton
                label="Suivant"
                icon="chevron-right"
                iconPosition="end"
                disabled={!hasNext || isPageLoading}
                onPress={() => void goNext()}
              />
            </View>
          ) : undefined
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => void refresh()}
            colors={[colors.actionPrimary]}
            tintColor={colors.actionPrimary}
          />
        }
      />
    );
  };

  return (
    <View style={[styles.root, { gap: spacing.sm }]}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={[typography.heading, { color: colors.textPrimary }]}>
          Vos dernières parties
        </Text>
        {status === 'ready' && total > 0 && (
          <Text style={[typography.caption, { color: colors.textSecondary }]}>{total} au total</Text>
        )}
      </View>
      <HistoryFilterBar filters={filters} opponents={opponents} onChange={(next) => void setFilters(next)} />
      {status === 'ready' && isOffline && (
        <Text accessibilityRole="alert" style={[typography.caption, { color: colors.danger }]}>
          Hors ligne : parties enregistrées sur ce téléphone.
        </Text>
      )}
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pageButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
