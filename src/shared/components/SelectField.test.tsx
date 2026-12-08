import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { ThemeProvider } from '@/shared/providers/ThemeProvider';

import { SelectField } from './SelectField';

jest.mock('@expo/vector-icons', () => ({ MaterialCommunityIcons: () => null }));
// On garde le module réel (PaperProvider en a besoin), seules les marges sont figées
jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual<object>('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  }),
}));

const OPTIONS = [
  {
    value: null,
    label: 'Tous les adversaires',
  },
  {
    value: 'u1',
    label: 'Jean Dupont',
  },
  {
    value: 'u2',
    label: 'Sarah Chen',
  },
];

const wrapper = ({ children }: { children: ReactNode }) => <ThemeProvider>{children}</ThemeProvider>;

describe('SelectField', () => {
  it('affiche le choix courant puis renvoie le choix fait dans la liste', async () => {
    const onChange = jest.fn();
    await render(<SelectField label="Contre" options={OPTIONS} value={null} onChange={onChange} />, { wrapper });

    expect(screen.getByText('Tous les adversaires')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Contre : Tous les adversaires'));
    await fireEvent.press(screen.getByText('Sarah Chen'));

    expect(onChange).toHaveBeenCalledWith('u2');
  });

  it('ne signale rien quand on reprend le choix courant', async () => {
    const onChange = jest.fn();
    await render(<SelectField label="Contre" options={OPTIONS} value="u1" onChange={onChange} />, { wrapper });

    await fireEvent.press(screen.getByLabelText('Contre : Jean Dupont'));
    await fireEvent.press(screen.getAllByText('Jean Dupont')[1]);

    expect(onChange).not.toHaveBeenCalled();
  });
});
