import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuthStore } from '@/features/auth';
import { AppError } from '@/shared/lib/errors';
import { ThemeProvider } from '@/shared/providers/ThemeProvider';

import AuthNavigator from './AuthNavigator';
import type { RootStackParamList } from './navigation.types';

// Même imbrication que RootNavigator : les liens des écrans visent la route « Auth »
const RootStack = createNativeStackNavigator<RootStackParamList>();

// API simulée : le store d'authentification réel appelle ce service
jest.mock('@/features/auth/services/authService', () => ({
  login: jest.fn(),
  register: jest.fn(),
  renewSession: jest.fn(),
  logout: jest.fn(),
  fetchMe: jest.fn(),
}));
// L'écran d'inscription interroge la permission caméra au montage
jest.mock('expo-camera', () => ({
  useCameraPermissions: () => [
    {
      granted: false,
      canAskAgain: true,
    },
    jest.fn(),
  ],
}));

const api = jest.requireMock<{ login: jest.Mock; fetchMe: jest.Mock }>('@/features/auth/services/authService');

const VALID_EMAIL = 'john.doe@example.com';
const VALID_PASSWORD = 'UnSuperJeuDePokerEnAR';
const USER = {
  id: 'u1',
  email: VALID_EMAIL,
  firstName: 'John',
  lastName: 'Doe',
};

const renderAuth = () =>
  render(
    <SafeAreaProvider
      initialMetrics={{
        frame: {
          x: 0,
          y: 0,
          width: 390,
          height: 844,
        },
        insets: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        },
      }}
    >
      <ThemeProvider>
        <NavigationContainer>
          <RootStack.Navigator screenOptions={{ headerShown: false }}>
            <RootStack.Screen name="Auth" component={AuthNavigator} />
          </RootStack.Navigator>
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>,
  );

const fillAndSubmit = async (email: string, password: string) => {
  await fireEvent.changeText(screen.getByLabelText('Email'), email);
  await fireEvent.changeText(screen.getByLabelText('Mot de passe'), password);
  await fireEvent.press(screen.getByText('Se connecter'));
};

describe('Parcours de connexion', () => {
  beforeEach(() => {
    api.login.mockReset();
    api.fetchMe.mockReset();
    useAuthStore.setState({
      status: 'unauthenticated',
      user: null,
    });
  });

  it('affiche les erreurs de champ sans appeler l’API si le formulaire est vide', async () => {
    await renderAuth();

    await fireEvent.press(screen.getByText('Se connecter'));

    expect(await screen.findByText("L'email est requis.")).toBeOnTheScreen();
    expect(screen.getByText('Le mot de passe est requis.')).toBeOnTheScreen();
    expect(api.login).not.toHaveBeenCalled();
  });

  it('refuse un email mal formé et un mot de passe trop court', async () => {
    await renderAuth();

    await fillAndSubmit('pas-un-email', 'court');

    expect(await screen.findByText("Format d'email invalide.")).toBeOnTheScreen();
    expect(screen.getByText(/au moins 20 caractères/)).toBeOnTheScreen();
    expect(api.login).not.toHaveBeenCalled();
  });

  it('connecte l’utilisateur et met à jour l’état global', async () => {
    api.login.mockResolvedValueOnce(undefined);
    api.fetchMe.mockResolvedValueOnce(USER);
    await renderAuth();

    await fillAndSubmit(`  ${VALID_EMAIL} `, VALID_PASSWORD);

    await waitFor(() => expect(useAuthStore.getState().status).toBe('authenticated'));
    expect(api.login).toHaveBeenCalledWith({
      email: VALID_EMAIL,
      password: VALID_PASSWORD,
    });
    expect(useAuthStore.getState().user).toEqual(USER);
  });

  it('affiche le message du serveur si les identifiants sont refusés', async () => {
    api.login.mockRejectedValueOnce(new AppError('UNAUTHORIZED', 'Identifiants invalides', 401));
    await renderAuth();

    await fillAndSubmit(VALID_EMAIL, VALID_PASSWORD);

    expect(await screen.findByText('Identifiants invalides')).toBeOnTheScreen();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
    expect(api.fetchMe).not.toHaveBeenCalled();
  });

  it('navigue vers l’inscription depuis le lien « Créer un compte »', async () => {
    await renderAuth();

    await fireEvent.press(screen.getByText('Créer un compte'));

    expect(await screen.findByText('Créer votre compte')).toBeOnTheScreen();
  });
});
