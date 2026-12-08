import Svg, { Circle, Path } from 'react-native-svg';

interface PokerChipProps {
  size: number;
  color: string;
}

const EDGE_COLOR = '#FFFFFF';
// Dessin dans une grille de 48 : six marques blanches réparties sur la tranche
const EDGE_RADIUS = 20;
const MARKS = 6;
const MARK_LENGTH = (2 * Math.PI * EDGE_RADIUS) / (MARKS * 2);
const SPADE =
  'M24 15 C27 20 32 22 32 26.5 C32 30.5 27.5 31.5 25 29 L26.5 33 L21.5 33 L23 29 C20.5 31.5 16 30.5 16 26.5 C16 22 21 20 24 15 Z';

/** Jeton de casino : tranche marquée, liseré et pique au centre. */
const PokerChip = ({ size, color }: PokerChipProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Circle cx={24} cy={24} r={23.5} fill={color} />
    <Circle
      cx={24}
      cy={24}
      r={EDGE_RADIUS}
      fill="none"
      stroke={EDGE_COLOR}
      strokeWidth={7}
      strokeDasharray={[MARK_LENGTH, MARK_LENGTH]}
    />
    <Circle cx={24} cy={24} r={14} fill={color} stroke={EDGE_COLOR} strokeWidth={1.5} />
    <Path d={SPADE} fill={EDGE_COLOR} />
  </Svg>
);

export default PokerChip;
