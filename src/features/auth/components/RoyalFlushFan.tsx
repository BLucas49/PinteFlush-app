import { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  type ImageSourcePropType,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';
import { CARD_COLORS } from '@/shared/styles/tokens/COLORS';

// Quinte flush royale à cœur : la « Flush » de PinteFlush
const CARDS: ImageSourcePropType[] = [
  require('../../../../assets/images/cards/10_hearts.png'),
  require('../../../../assets/images/cards/J_hearts.png'),
  require('../../../../assets/images/cards/Q_hearts.png'),
  require('../../../../assets/images/cards/K_hearts.png'),
  require('../../../../assets/images/cards/A_hearts.png'),
];

const CARD_RATIO = 880 / 630;
const MIDDLE = (CARDS.length - 1) / 2;

/** Décor de la connexion : la main s'ouvre en éventail à l'arrivée sur l'écran. */
const RoyalFlushFan = () => {
  const { radii, shadows } = useTheme();
  const { width: screenWidth } = useWindowDimensions();
  const [spread] = useState(() => new Animated.Value(0));
  const width = Math.min(screenWidth * 0.16, 68);
  const height = width * CARD_RATIO;

  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      Animated.timing(spread, {
        toValue: 1,
        duration: reduceMotion ? 0 : 600,
        delay: reduceMotion ? 0 : 150,
        useNativeDriver: true,
      }).start();
    });
  }, [spread]);

  const spreadTo = <T extends number | string>(from: T, to: T) =>
    spread.interpolate({
      inputRange: [0, 1],
      outputRange: [from, to],
    });

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.fan, { height: height * 1.25 }]}
    >
      {CARDS.map((source, index) => {
        // Position par rapport à la carte centrale (-2 à 2)
        const offset = index - MIDDLE;
        const cardStyle = {
          borderRadius: radii.sm,
          // Fond opaque : sans lui, Android ne dessine pas l'ombre
          backgroundColor: CARD_COLORS.face,
          transform: [
            { translateX: spreadTo(0, offset * width * 0.62) },
            { translateY: spreadTo(0, (offset * offset * 0.07 - 0.14) * width) },
            { rotate: spreadTo('0deg', `${offset * 9}deg`) },
          ],
        };
        return (
          <Animated.View key={index} style={[styles.card, shadows.floatingLight, cardStyle]}>
            <Animated.Image
              source={source}
              resizeMethod="resize"
              style={{
                width,
                height,
              }}
            />
          </Animated.View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  fan: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { position: 'absolute' },
});

export default RoyalFlushFan;
