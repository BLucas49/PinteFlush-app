import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { GameOverScreen, GameScreen, ScannerScreen, WaitingRoomScreen } from '@/features/game';
import { GameDetailScreen, HistoryMapScreen } from '@/features/history';
import { DeleteAccountScreen, EditAvatarScreen, EditInfoScreen } from '@/features/profile';
import { SettingsScreen, TermsScreen } from '@/features/settings';

import MainTabs from './MainTabs';
import type { AppStackParamList } from './navigation.types';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
    <Stack.Screen name="Scanner" component={ScannerScreen} options={{ headerShown: false }} />
    <Stack.Screen name="WaitingRoom" component={WaitingRoomScreen} options={{ headerShown: false }} />
    <Stack.Screen
      name="Game"
      component={GameScreen}
      options={{
        headerShown: false,
        gestureEnabled: false,
      }}
    />
    <Stack.Screen
      name="GameOver"
      component={GameOverScreen}
      options={{
        presentation: 'modal',
        headerShown: false,
        gestureEnabled: false,
      }}
    />
    <Stack.Screen name="HistoryMap" component={HistoryMapScreen} options={{ title: 'Carte des parties' }} />
    <Stack.Screen name="GameDetail" component={GameDetailScreen} options={{ title: 'Détail de la partie' }} />
    <Stack.Screen name="Terms" component={TermsScreen} options={{ title: "Conditions d'utilisation" }} />
    <Stack.Screen name="EditAvatar" component={EditAvatarScreen} options={{ title: 'Photo de profil' }} />
    <Stack.Screen name="EditInfo" component={EditInfoScreen} options={{ title: 'Mes informations' }} />
    <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} options={{ title: 'Supprimer mon compte' }} />
    <Stack.Screen name="Preferences" component={SettingsScreen} options={{ title: 'Préférences' }} />
  </Stack.Navigator>
);

export default AppNavigator;
