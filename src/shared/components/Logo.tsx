import { Image, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

export const Logo = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container_logo}>
      <Image source={require('../../../assets/images/LogoPinteFlush.png')} />
      <Text style={[styles.title, { color: colors.textPrimary }]}>PinteFlush</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container_logo: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    flexDirection: 'row',
    fontWeight: 600,
  },
});
