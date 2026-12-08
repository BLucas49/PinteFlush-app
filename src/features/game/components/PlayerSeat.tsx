import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { CardId } from '@/features/ar';
import { useTheme } from '@/shared/hooks/useTheme';
import { formatChips } from '@/shared/utils/chips';
import { getInitials } from '@/shared/utils/initials';

import { STATUS_ENTERING } from '../constants/ANIMATIONS';
import { ACTIVE_SEAT_PULSE_MS, ACTIVE_SEAT_SCALE } from '../constants/GAME';
import type { PlayerRole } from '../types/game.types';
import PlayerHand from './PlayerHand';
import TurnTimerBar from './TurnTimerBar';

interface PlayerSeatProps {
  firstName: string;
  lastName: string;
  role?: PlayerRole;
  totalChips: number;
  currentBet?: number;
  isWaiting?: boolean;
  /** Remplace le statut calculé. */
  status?: string;
  /** C'est à ce joueur de parler : bordure mise en avant. */
  isActive?: boolean;
  revealedCards?: CardId[];
  // Temps restant du joueur actif
  secondsLeft?: number;
  turnDuration?: number;
}

const AVATAR_SIZE = 32;
const REVEALED_CARD_HEIGHT = 36;
const ACTIVE_BORDER_WIDTH = 3;

function getStatus(currentBet: number | undefined, isWaiting: boolean): string | null {
  if (currentBet !== undefined) {
    return `Mise : ${formatChips(currentBet)}`;
  }
  return isWaiting ? 'En attente' : null;
}

const PlayerSeat = ({
  firstName,
  lastName,
  role = 'none',
  totalChips,
  currentBet,
  isWaiting = false,
  status: statusOverride,
  isActive = false,
  revealedCards,
  secondsLeft = 0,
  turnDuration = 0,
}: PlayerSeatProps) => {
  const { colors, radii, shadows, spacing, typography, isDark } = useTheme();
  const scale = useSharedValue(1);

  // Le joueur actif pulse doucement pour attirer l'œil
  useEffect(() => {
    if (isActive) {
      scale.set(withRepeat(withTiming(ACTIVE_SEAT_SCALE, { duration: ACTIVE_SEAT_PULSE_MS }), -1, true));
      return;
    }
    cancelAnimation(scale);
    scale.set(withTiming(1, { duration: ACTIVE_SEAT_PULSE_MS }));
  }, [isActive, scale]);

  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const status = statusOverride ?? getStatus(currentBet, isWaiting);
  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <Animated.View
      accessible
      accessibilityLabel={[fullName, `${formatChips(totalChips)} jetons`, status, isActive ? 'à son tour' : null]
        .filter(Boolean)
        .join(', ')}
      style={[
        styles.container,
        isDark ? shadows.floatingDark : shadows.floatingLight,
        pulseStyle,
        {
          backgroundColor: colors.surface,
          borderRadius: radii.md,
          borderWidth: ACTIVE_BORDER_WIDTH,
          borderColor: isActive ? colors.actionPrimary : 'transparent',
          padding: spacing.sm,
          gap: spacing.xs,
        },
      ]}
    >
      <View style={styles.header}>
        <Avatar.Text
          size={AVATAR_SIZE}
          label={getInitials(firstName, lastName)}
          color={colors.textSecondary}
          style={{ backgroundColor: colors.surfaceViolet }}
        />
        {role !== 'none' ? (
          <View
            style={[
              styles.role,
              {
                backgroundColor: colors.surfaceViolet,
                borderRadius: radii.sm,
              },
            ]}
          >
            <Text style={[typography.caption, { color: colors.textSecondary }]}>{role}</Text>
          </View>
        ) : null}
      </View>
      <Text numberOfLines={1} style={[typography.action, { color: colors.textPrimary }]}>
        {fullName}
      </Text>
      <Text style={[typography.heading, { color: colors.textPrimary }]}>{formatChips(totalChips)}</Text>
      {revealedCards && revealedCards.length > 0 ? (
        <PlayerHand cards={revealedCards} cardHeight={REVEALED_CARD_HEIGHT} />
      ) : null}
      {status ? (
        <Animated.Text
          key={status}
          entering={STATUS_ENTERING}
          style={[typography.caption, { color: colors.actionPrimary }]}
        >
          {status}
        </Animated.Text>
      ) : null}
      {isActive ? (
        <>
          <View
            style={[
              styles.turnBadge,
              {
                backgroundColor: colors.actionPrimary,
                borderRadius: radii.sm,
              },
            ]}
          >
            <Text style={[typography.caption, { color: colors.onAction }]}>{`À son tour · ${secondsLeft} s`}</Text>
          </View>
          <TurnTimerBar secondsLeft={secondsLeft} duration={turnDuration} />
        </>
      ) : null}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    minWidth: 112,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  turnBadge: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  role: {
    minWidth: 24,
    paddingHorizontal: 6,
    paddingVertical: 4,
    alignItems: 'center',
  },
});

export default PlayerSeat;
