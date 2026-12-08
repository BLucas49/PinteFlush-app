import { useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { useTheme } from '@/shared/hooks/useTheme';

import { CHIP_FALL_MS, CHIP_RAIN_COUNT, CHIP_RAIN_SPREAD_MS } from '../constants/ANIMATIONS';
import { createChips, type FallingChip } from '../utils/chipRain';
import PokerChip from './PokerChip';

// Épaisseur apparente d'un jeton vu par la tranche : il ne disparaît jamais tout à fait
const MIN_FLIP_SCALE = 0.14;

interface ChipProps {
  chip: FallingChip;
  color: string;
  width: number;
  height: number;
}

const Chip = ({ chip, color, width, height }: ChipProps) => {
  const { x, size, opacity, delayMs, durationMs, sway, swayPhase, spins, flips } = chip;
  const fall = useSharedValue(0);

  useEffect(() => {
    // Départ avec un peu de vitesse puis accélération, comme sous l'effet de la gravité
    fall.set(
      withDelay(
        delayMs,
        withTiming(1, {
          duration: durationMs,
          easing: Easing.bezier(0.35, 0.15, 0.7, 0.75),
        }),
      ),
    );
  }, [fall, delayMs, durationMs]);

  const style = useAnimatedStyle(() => {
    const progress = fall.get();
    const flip = Math.abs(Math.cos(progress * Math.PI * flips + swayPhase));
    return {
      transform: [
        { translateX: Math.sin(progress * Math.PI * 3 + swayPhase) * sway },
        // Part juste au-dessus de l'écran et finit juste en dessous
        { translateY: progress * (height + size * 2) },
        { rotate: `${progress * spins * 360}deg` },
        { scaleY: Math.max(flip, MIN_FLIP_SCALE) },
      ],
    };
  });

  return (
    <Animated.View
      renderToHardwareTextureAndroid
      style={[
        styles.chip,
        {
          left: x * (width - size),
          top: -size,
          opacity,
        },
        style,
      ]}
    >
      <PokerChip size={size} color={color} />
    </Animated.View>
  );
};

/** Pluie de jetons sur tout l'écran, jouée une fois. */
const ChipRain = () => {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const chips = useMemo(() => createChips(CHIP_RAIN_COUNT, CHIP_FALL_MS, CHIP_RAIN_SPREAD_MS), []);
  const palette = [colors.gold, colors.actionPrimary, colors.accent, colors.gold];

  if (reducedMotion) {
    return null;
  }

  return (
    <View
      pointerEvents="none"
      style={styles.overlay}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {chips.map((chip, index) => (
        <Chip key={index} chip={chip} color={palette[index % palette.length]} width={width} height={height} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  chip: {
    position: 'absolute',
  },
});

export default ChipRain;
