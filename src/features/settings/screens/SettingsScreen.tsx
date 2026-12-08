import { useNavigation } from '@react-navigation/native';
import type { PropsWithChildren } from 'react';
import { Linking, ScrollView, Text, View } from 'react-native';

import { MenuItem } from '@/shared/components/MenuItem';
import { OSM_COPYRIGHT_URL } from '@/shared/constants/CREDITS';
import { useTheme } from '@/shared/hooks/useTheme';

import PermissionsInfo from '../components/PermissionsInfo';
import ThemeModeSelector from '../components/ThemeModeSelector';

const Section = ({ title, children }: PropsWithChildren<{ title: string }>) => {
  const { colors, spacing, typography } = useTheme();
  return (
    <View style={{ gap: spacing.compact }}>
      <Text style={[typography.heading, { color: colors.textPrimary }]}>{title}</Text>
      {children}
    </View>
  );
};

const SettingsScreen = () => {
  const { colors, spacing } = useTheme();
  const navigation = useNavigation();

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{
        padding: spacing.md,
        gap: spacing.xl,
      }}
    >
      <Section title="Apparence">
        <ThemeModeSelector />
      </Section>

      <Section title="Permissions">
        <PermissionsInfo />
      </Section>

      <Section title="Informations légales">
        <MenuItem
          icon="file-document-outline"
          title="Conditions d'utilisation"
          description="Règles du jeu, données personnelles et permissions"
          onPress={() => navigation.navigate('App', { screen: 'Terms' })}
        />
        <MenuItem
          icon="map-outline"
          title="Crédits cartographiques"
          description="Données © les contributeurs d’OpenStreetMap, tuiles OpenFreeMap © OpenMapTiles"
          onPress={() => void Linking.openURL(OSM_COPYRIGHT_URL)}
        />
      </Section>
    </ScrollView>
  );
};

export default SettingsScreen;
