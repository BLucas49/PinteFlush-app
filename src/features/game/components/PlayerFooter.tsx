import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import Animated from 'react-native-reanimated';

import { AppButton } from '@/shared/components/AppButton';
import { useTheme } from '@/shared/hooks/useTheme';
import { formatChips, formatChipsLabel } from '@/shared/utils/chips';
import { getInitials } from '@/shared/utils/initials';

import { STATUS_ENTERING } from '../constants/ANIMATIONS';
import { TURN_WARNING_S } from '../constants/GAME';
import type { CurrentPlayer } from '../types/game.types';
import PlayerHand from './PlayerHand';
import RaiseControls from './RaiseControls';
import TurnTimerBar from './TurnTimerBar';

interface PlayerFooterProps {
  player: CurrentPlayer;
  /** Dernier refus d'action renvoyé par le serveur. */
  actionError?: string | null;
  onFold?: () => void;
  onCheck?: () => void;
  onCall?: () => void;
  /** `amount` = mise totale visée sur ce tour. */
  onRaise?: (amount: number) => void;
}

const turnLabel = (player: CurrentPlayer): string => {
  if (player.isEliminated) {
    return 'Vous êtes éliminé';
  }
  if (player.isMyTurn) {
    return 'À vous de jouer';
  }
  return player.isInHand ? 'En attente des autres joueurs' : 'Vous êtes couché';
};

const AVATAR_SIZE = 28;
const DOT_SIZE = 8;
const TIMER_BAR_HEIGHT = 6;

const PlayerFooter = ({ player, actionError, onFold, onCheck, onCall, onRaise }: PlayerFooterProps) => {
  const { colors, spacing, typography } = useTheme();
  const [raising, setRaising] = useState(false);
  const disabled = !player.isMyTurn;
  // Le sélecteur de relance se referme dès que ce n'est plus mon tour
  const showRaise = raising && player.isMyTurn && player.canRaise;
  const fullName = `${player.firstName} ${player.lastName}`.trim();
  // Paper ajoute 24 px de marge de chaque côté du texte : trop pour trois boutons côte à côte
  const actionLabelStyle = { marginHorizontal: spacing.xs };
  const timerColor = player.secondsLeft <= TURN_WARNING_S ? colors.danger : colors.actionPrimary;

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
      <View style={styles.row}>
        <View style={[styles.turn, { gap: spacing.xs }]}>
          <View
            style={[styles.dot, { backgroundColor: player.isMyTurn ? colors.actionPrimary : colors.textSecondary }]}
          />
          <Animated.Text
            key={turnLabel(player)}
            entering={STATUS_ENTERING}
            style={[typography.action, { color: player.isMyTurn ? colors.actionPrimary : colors.textSecondary }]}
          >
            {turnLabel(player)}
          </Animated.Text>
        </View>
        {player.isMyTurn ? (
          <Text
            accessibilityLabel={`${player.secondsLeft} secondes restantes`}
            style={[typography.heading, { color: timerColor }]}
          >
            {`${player.secondsLeft} s`}
          </Text>
        ) : null}
      </View>

      {player.isMyTurn ? (
        <TurnTimerBar secondsLeft={player.secondsLeft} duration={player.turnDuration} height={TIMER_BAR_HEIGHT} />
      ) : null}

      <View style={[styles.hand, { gap: spacing.sm }]}>
        {player.hand ? <PlayerHand cards={player.hand} /> : null}
        <View style={styles.info}>
          <View style={[styles.identity, { gap: spacing.xs }]}>
            <Avatar.Text
              size={AVATAR_SIZE}
              label={getInitials(player.firstName, player.lastName)}
              color={colors.textSecondary}
              style={{ backgroundColor: colors.surfaceViolet }}
            />
            <Text numberOfLines={1} style={[styles.name, typography.action, { color: colors.textPrimary }]}>
              {fullName}
            </Text>
          </View>
          <View style={[styles.chips, { gap: spacing.sm }]}>
            <Text style={[typography.heading, { color: colors.textPrimary }]}>
              {formatChipsLabel(player.totalChips)}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {`Votre mise : ${formatChips(player.currentBet)}`}
            </Text>
          </View>
        </View>
      </View>

      {player.isMyTurn ? (
        <View style={styles.row}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {`À suivre : ${formatChipsLabel(player.followAmount)}`}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {`Relance min. : ${formatChips(player.minRaise)}`}
          </Text>
        </View>
      ) : null}

      {showRaise ? (
        <RaiseControls
          min={player.minRaise}
          max={player.maxRaise}
          step={player.raiseStep}
          onCancel={() => setRaising(false)}
          onConfirm={(amount) => {
            setRaising(false);
            onRaise?.(amount);
          }}
        />
      ) : null}

      {!showRaise && !player.isEliminated ? (
        <View style={[styles.row, { gap: spacing.sm }]}>
          <AppButton
            variant="tonal"
            style={styles.action}
            labelStyle={actionLabelStyle}
            disabled={disabled}
            onPress={onFold}
          >
            Se coucher
          </AppButton>
          {player.canCheck ? (
            <AppButton style={styles.action} labelStyle={actionLabelStyle} disabled={disabled} onPress={onCheck}>
              Checker
            </AppButton>
          ) : (
            <AppButton style={styles.action} labelStyle={actionLabelStyle} disabled={disabled} onPress={onCall}>
              {`Suivre ${formatChips(player.followAmount)}`}
            </AppButton>
          )}
          <AppButton
            variant="tonal"
            style={styles.action}
            labelStyle={actionLabelStyle}
            disabled={disabled || !player.canRaise}
            onPress={() => setRaising(true)}
          >
            Relancer
          </AppButton>
        </View>
      ) : null}

      {actionError ? (
        <Text accessibilityRole="alert" style={[typography.caption, { color: colors.danger }]}>
          {actionError}
        </Text>
      ) : null}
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
  turn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
  hand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flexShrink: 1,
  },
  action: {
    flex: 1,
  },
});

export default PlayerFooter;
