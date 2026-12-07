import { render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { ThemeProvider } from '@/shared/providers/ThemeProvider';

import type { GameSummary } from '../types/history.types';
import { GameSummaryCard } from './GameSummaryCard';

jest.mock('@expo/vector-icons', () => ({ MaterialCommunityIcons: () => null }));

const GAME: GameSummary = {
  id: 'g1',
  name: 'Le Friday Deepstack',
  endedAt: '2026-10-24T18:30:00.000Z',
  playersCount: 3,
  winner: {
    id: 'u1',
    firstName: 'Jean',
    lastName: 'Dupont',
  },
  me: {
    place: 1,
    eloDelta: 420,
  },
};

const wrapper = ({ children }: { children: ReactNode }) => <ThemeProvider>{children}</ThemeProvider>;

describe('GameSummaryCard', () => {
  it('affiche le nom de la partie, le vainqueur et mon résultat', async () => {
    await render(<GameSummaryCard game={GAME} />, { wrapper });

    expect(screen.getByText('Le Friday Deepstack')).toBeTruthy();
    expect(screen.getByText('Jean D.')).toBeTruthy();
    expect(screen.getByText('1er')).toBeTruthy();
    expect(screen.getByText(/\+ 420/)).toBeTruthy();
  });

  it("masque place et points quand je n'ai pas joué", async () => {
    await render(
      <GameSummaryCard
        game={{
          ...GAME,
          me: null,
        }}
      />,
      { wrapper },
    );

    expect(screen.getByText('3 joueurs')).toBeTruthy();
    expect(screen.queryByText('1er')).toBeNull();
    expect(screen.queryByText(/pts/)).toBeNull();
  });

  it('affiche une perte de points', async () => {
    await render(
      <GameSummaryCard
        game={{
          ...GAME,
          me: {
            place: 3,
            eloDelta: -16,
          },
        }}
      />,
      { wrapper },
    );

    expect(screen.getByText('3e')).toBeTruthy();
    expect(screen.getByText(/− 16/)).toBeTruthy();
  });
});
