import { useEffect } from 'react';
import { Image, type ImageSourcePropType, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { CARD_BACK_IMAGE, CARD_IMAGES } from '@/features/ar';

import { END_CARDS_DELAY_MS, END_CARDS_LOSE_DELAY_MS, END_CARDS_LOSE_MS } from '../constants/ANIMATIONS';
import type { GameOutcome } from '../utils/outcome';

const CARD_HEIGHT = 112;
const CARD_WIDTH = Math.round((CARD_HEIGHT * 630) / 880);
const FAN_ANGLE = 14;
const FAN_SHIFT = 40;
const FAN_LIFT = 7;
const MUCK_DROP = 24;

// Victoire : une quinte flush royale. Défaite : une main retournée qu'on jette.
const ROYAL_FLUSH: ImageSourcePropType[] = [
  CARD_IMAGES['10_spades'],
  CARD_IMAGES.J_spades,
  CARD_IMAGES.Q_spades,
  CARD_IMAGES.K_spades,
  CARD_IMAGES.A_spades,
];
const MUCKED_HAND: ImageSourcePropType[] = Array.from({ length: 5 }, () => CARD_BACK_IMAGE);

interface FanCardProps {
  source: ImageSourcePropType;
  /** Position par rapport au centre de l'éventail (-2 à 2). */
  offset: number;
  /** 0 = paquet fermé, 1 = éventail ouvert. */
  spread: SharedValue<number>;
  isLoss: boolean;
}

const FanCard = ({ source, offset, spread, isLoss }: FanCardProps) => {
  const style = useAnimatedStyle(() => {
    const open = spread.get();
    // En cas de défaite, le paquet qui se referme tombe et reste de travers
    const muck = isLoss ? 1 - open : 0;
    return {
      opacity: 1 - muck * 0.45,
      transform: [
        { translateX: offset * FAN_SHIFT * open },
        { translateY: offset * offset * FAN_LIFT * open + muck * MUCK_DROP },
        { rotate: `${offset * FAN_ANGLE * open + muck * (offset * 5 - 8)}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.card, style]}>
      <Image source={source} style={styles.image} resizeMode="contain" />
    </Animated.View>
  );
};

const EndGameCards = ({ outcome }: { outcome: GameOutcome }) => {
  const isLoss = outcome === 'lose';
  const spread = useSharedValue(isLoss ? 1 : 0);

  useEffect(() => {
    spread.set(
      isLoss
        ? withDelay(
            END_CARDS_LOSE_DELAY_MS,
            withTiming(0, {
              duration: END_CARDS_LOSE_MS,
              easing: Easing.in(Easing.cubic),
            }),
          )
        : withDelay(
            END_CARDS_DELAY_MS,
            withSpring(1, {
              damping: 11,
              stiffness: 110,
              mass: 1,
            }),
          ),
    );
  }, [isLoss, spread]);

  const cards = isLoss ? MUCKED_HAND : ROYAL_FLUSH;

  return (
    <View style={styles.fan} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {cards.map((source, index) => (
        <FanCard key={index} source={source} offset={index - 2} spread={spread} isLoss={isLoss} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  fan: {
    height: CARD_HEIGHT + MUCK_DROP + FAN_LIFT * 4,
    alignItems: 'center',
  },
  card: {
    position: 'absolute',
    top: 0,
  },
  image: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
});

export default EndGameCards;
