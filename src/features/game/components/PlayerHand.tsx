import { Image, StyleSheet, View } from 'react-native';

import { CARD_IMAGES, type CardId } from '@/features/ar';
import { useTheme } from '@/shared/hooks/useTheme';

interface PlayerHandProps {
  cards: CardId[];
  cardHeight?: number;
}

const CARD_HEIGHT = 56;

const PlayerHand = ({ cards, cardHeight = CARD_HEIGHT }: PlayerHandProps) => {
  const { spacing } = useTheme();
  // Ratio d'une carte (630 x 880), la largeur est fixée pour ne pas dépendre de la taille de l'image
  const cardSize = {
    width: Math.round((cardHeight * 630) / 880),
    height: cardHeight,
  };

  return (
    <View style={[styles.container, { gap: spacing.xs }]}>
      {cards.map((id) => (
        <Image key={id} source={CARD_IMAGES[id]} style={cardSize} resizeMode="contain" accessibilityLabel={id} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
});

export default PlayerHand;
