import type { GameWinner } from '../types/history.types';

const DATE_FORMAT = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const TIME_FORMAT = new Intl.DateTimeFormat('fr-FR', {
  hour: '2-digit',
  minute: '2-digit',
});

/** « 24 OCT. 2026 · 20:30 », à l'heure locale. */
export function formatGameDate(iso: string): string {
  const date = new Date(iso);
  return `${DATE_FORMAT.format(date).toUpperCase()} · ${TIME_FORMAT.format(date)}`;
}

/** 1 → « 1er », 3 → « 3e » */
export function formatPlace(place: number): string {
  return place === 1 ? '1er' : `${place}e`;
}

/** « + 420 », « − 16 », « 0 » */
export function formatEloDelta(delta: number): string {
  if (delta > 0) {
    return `+ ${delta}`;
  }
  if (delta < 0) {
    return `− ${Math.abs(delta)}`;
  }
  return '0';
}

/** « Jean D. » */
export function formatWinnerName({ firstName, lastName }: GameWinner): string {
  const initial = lastName.trim().charAt(0).toUpperCase();
  return initial ? `${firstName} ${initial}.` : firstName;
}

export function formatPlayersCount(count: number): string {
  return `${count} joueur${count > 1 ? 's' : ''}`;
}
