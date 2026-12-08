import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { AppButton } from '@/shared/components/AppButton';
import { PlaceholderScreen } from '@/shared/components/PlaceholderScreen';
import { useTheme } from '@/shared/hooks/useTheme';

import ChipRain from '../components/ChipRain';
import EndGameCards from '../components/EndGameCards';
import { rankingEntering } from '../constants/ANIMATIONS';
import { useGameStore } from '../store/gameStore';
import { getOutcome } from '../utils/outcome';

/** « +16 », « -16 » ou « ±0 ». */
const formatEloDelta = (delta: number): string => {
  if (delta === 0) {
    return '±0';
  }
  return delta > 0 ? `+${delta}` : `${delta}`;
};

const OUTCOME_TITLES = {
  win: 'Victoire !',
  lose: 'Défaite',
};

const GameOverScreen = () => {
  const navigation = useNavigation();
  const { colors, radii, spacing, typography } = useTheme();
  const ranking = useGameStore((s) => s.ranking) ?? [];
  const sessionId = useGameStore((s) => s.sessionId);
  const outcome = getOutcome(ranking, sessionId);
  const eloDeltaColor = (delta: number) => {
    if (delta > 0) {
      return colors.success;
    }
    return delta < 0 ? colors.danger : colors.textSecondary;
  };

  // La partie est terminée : on libère l'état en quittant l'écran
  useEffect(() => () => useGameStore.getState().reset(), []);

  return (
    <View style={styles.screen}>
      <PlaceholderScreen
        title={outcome ? OUTCOME_TITLES[outcome] : 'Fin de partie'}
        subtitle="Classement final"
        header={outcome ? <EndGameCards outcome={outcome} /> : undefined}
      >
        <View
          style={[
            styles.list,
            {
              gap: spacing.sm,
              paddingHorizontal: spacing.lg,
            },
          ]}
        >
          {ranking.map((entry, index) => {
            const isMe = entry.id === sessionId;
            return (
              <Animated.View
                key={entry.id}
                entering={rankingEntering(index)}
                style={[
                  styles.row,
                  {
                    gap: spacing.md,
                    padding: spacing.md,
                    borderRadius: radii.md,
                    backgroundColor: colors.surface,
                    borderColor: isMe ? colors.actionPrimary : colors.border,
                  },
                ]}
              >
                <Text style={[typography.heading, { color: colors.actionPrimary }]}>{`${entry.place}`}</Text>
                <Text numberOfLines={1} style={[typography.body, styles.name, { color: colors.textPrimary }]}>
                  {isMe ? `${entry.name} (vous)` : entry.name}
                </Text>
                <Text
                  accessibilityLabel={`Élo ${entry.elo + entry.eloDelta}, ${formatEloDelta(entry.eloDelta)}`}
                  style={[typography.caption, { color: eloDeltaColor(entry.eloDelta) }]}
                >
                  {`${entry.elo + entry.eloDelta} (${formatEloDelta(entry.eloDelta)})`}
                </Text>
              </Animated.View>
            );
          })}
          <AppButton
            style={{ marginTop: spacing.md }}
            onPress={() => navigation.navigate('App', { screen: 'MainTabs' })}
          >
            Retour à l’accueil
          </AppButton>
        </View>
      </PlaceholderScreen>
      {outcome === 'win' ? <ChipRain /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    alignSelf: 'stretch',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  name: {
    flex: 1,
  },
});

export default GameOverScreen;
