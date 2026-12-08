import { Linking, type StyleProp, Text, type TextStyle } from 'react-native';

import { OSM_COPYRIGHT_URL } from '@/shared/constants/CREDITS';
import { useTheme } from '@/shared/hooks/useTheme';

interface OsmCreditProps {
  /** Texte affiché ; doit toujours citer OpenStreetMap. */
  label?: string;
  style?: StyleProp<TextStyle>;
}

/** Crédit cliquable vers la page de licence d'OpenStreetMap. */
export function OsmCredit({ label = '© les contributeurs d’OpenStreetMap', style }: OsmCreditProps) {
  const { colors, typography } = useTheme();
  return (
    <Text
      accessibilityRole="link"
      onPress={() => void Linking.openURL(OSM_COPYRIGHT_URL)}
      style={[typography.caption, { color: colors.textSecondary }, style]}
    >
      {label}
    </Text>
  );
}
