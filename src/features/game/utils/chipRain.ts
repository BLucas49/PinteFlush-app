export interface FallingChip {
  /** Position horizontale, de 0 (bord gauche) à 1 (bord droit). */
  x: number;
  size: number;
  opacity: number;
  delayMs: number;
  durationMs: number;
  /** Balancement latéral, en pixels. */
  sway: number;
  swayPhase: number;
  /** Tours à plat pendant la chute (signe = sens). */
  spins: number;
  /** Retournements pile/face pendant la chute. */
  flips: number;
}

// Suite pseudo-aléatoire stable : mêmes jetons d'un rendu à l'autre
const noise = (index: number, seed: number) => {
  const value = Math.sin(index * 127.1 + seed * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const MIN_SIZE = 16;
const MAX_SIZE = 46;

/**
 * Jetons de la pluie, triés du plus lointain au plus proche : les petits sont pâles et lents,
 * les gros opaques et rapides, ce qui donne de la profondeur.
 */
export const createChips = (count: number, fallMs: number, spreadMs: number): FallingChip[] =>
  Array.from({ length: count }, (_, index) => {
    const depth = noise(index, 1);
    return {
      // Une colonne par jeton, mélangée, pour couvrir toute la largeur sans paquets
      x: (((index * 17) % count) + noise(index, 2)) / count,
      size: MIN_SIZE + depth * (MAX_SIZE - MIN_SIZE),
      opacity: 0.45 + depth * 0.55,
      // Davantage de départs au début : une averse qui s'éclaircit
      delayMs: noise(index, 3) ** 2 * spreadMs,
      durationMs: fallMs * (1.5 - depth * 0.6),
      sway: 8 + noise(index, 4) * 28,
      swayPhase: noise(index, 5) * Math.PI * 2,
      spins: (noise(index, 6) - 0.5) * 3,
      flips: 2 + noise(index, 7) * 4,
    };
  }).sort((a, b) => a.size - b.size);
