import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

interface UserAvatarProps {
  initials: string;
  uri?: string | null;
  size?: number;
}

export function UserAvatar({ initials, uri, size = 40 }: Readonly<UserAvatarProps>) {
  const { colors, typography } = useTheme();
  // On mémorise l'URL en échec : une nouvelle URL (nouvel avatar) retente le chargement
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const showImage = !!uri && uri !== failedUri;
  const shape = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };
  const fontSize = size * 0.36;

  return (
    <View style={[styles.container, shape, { backgroundColor: colors.actionPrimary }]}>
      {showImage ? (
        <Image source={{ uri }} style={shape} onError={() => setFailedUri(uri)} accessibilityIgnoresInvertColors />
      ) : (
        <Text
          //  Ignore le zoom de police système
          maxFontSizeMultiplier={1}
          numberOfLines={1}
          style={[
            typography.action,
            styles.initials,
            {
              color: colors.onAction,
              fontSize,
              // Le lineHeight calé sur fontSize
              lineHeight: Math.round(fontSize * 1.2),
            },
          ]}
        >
          {initials}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initials: {
    includeFontPadding: false,
    textAlign: 'center',
  },
});
