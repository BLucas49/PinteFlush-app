import { FadeInDown, FadeOut, FlipInEasyX, FlipInEasyY, ZoomIn } from 'react-native-reanimated';

// Les animations d'entrée/sortie sont construites une seule fois, hors des composants.
// Reanimated les neutralise de lui-même si l'appareil demande de réduire les animations.

// Distribution : les cartes se retournent l'une après l'autre
const DEAL_STAGGER_MS = 140;
export const CARD_DEAL_ENTERING = [0, 1].map((index) => FlipInEasyY.duration(350).delay(index * DEAL_STAGGER_MS));

export const PHASE_ENTERING = FlipInEasyX.duration(350);
export const STATUS_ENTERING = FadeInDown.duration(250);
export const RESULT_ENTERING = ZoomIn.springify().damping(14).stiffness(180);
export const RESULT_EXITING = FadeOut.duration(200);

// Le pot grossit brièvement quand des jetons arrivent
export const POT_BUMP_SCALE = 1.15;
export const POT_BUMP_MS = 160;

// Fin de partie : l'éventail de cartes joue d'abord, puis le classement arrive ligne par ligne
export const END_CARDS_DELAY_MS = 200;
export const END_CARDS_LOSE_DELAY_MS = 600;
export const END_CARDS_LOSE_MS = 900;
const RANKING_DELAY_MS = 700;
const RANKING_STAGGER_MS = 120;
export const rankingEntering = (index: number) => FadeInDown.delay(RANKING_DELAY_MS + index * RANKING_STAGGER_MS);

export const CHIP_RAIN_COUNT = 48;
export const CHIP_FALL_MS = 2200;
export const CHIP_RAIN_SPREAD_MS = 2200;
