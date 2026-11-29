import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useTheme } from '@/shared/hooks/useTheme';

import { TURN_WARNING_S } from '../constants/GAME';

interface TurnTimerBarProps {
  secondsLeft: number;
  duration: number;
  height?: number;
}

// Le compte à rebours avance par seconde : on anime la barre sur la même durée
const STEP_MS = 1000;

const TurnTimerBar = ({ secondsLeft, duration, height = 4 }: TurnTimerBarProps) => {
  const { colors } = useTheme();
  const progress = useSharedValue(duration > 0 ? secondsLeft / duration : 0);

  useEffect(() => {
    // La barre glisse vers la seconde suivante pour se vider en continu
    const target = duration > 0 ? Math.max(secondsLeft - 1, 0) / duration : 0;
    progress.set(
      withTiming(target, {
        duration: STEP_MS,
        easing: Easing.linear,
      }),
    );
  }, [secondsLeft, duration, progress]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${progress.get() * 100}%` }));
  const fillColor = secondsLeft <= TURN_WARNING_S ? colors.danger : colors.actionPrimary;

  return (
    <View
      style={[
        styles.track,
        {
          height,
          borderRadius: height / 2,
          backgroundColor: colors.surfaceViolet,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.fill,
          {
            borderRadius: height / 2,
            backgroundColor: fillColor,
          },
          fillStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    alignSelf: 'stretch',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});

export default TurnTimerBar;
