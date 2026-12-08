import { Image, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

export const Logo = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container_logo}>
      <Image source={require('../../../assets/images/LogoPinteFlush.png')} style={styles.image} />
      <Text style={[styles.title, { color: colors.textPrimary }]}>PinteFlush</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container_logo: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  image: {
    width: 36,
    height: 35,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
});
