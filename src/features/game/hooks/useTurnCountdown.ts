import { useEffect, useState } from 'react';

const TICK_MS = 250;

/** Secondes restantes avant `endsAt` (timestamp ms), 0 si aucun tour en cours. */
export const useTurnCountdown = (endsAt: number): number => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!endsAt) {
      return;
    }
    const tick = () => setNow(Date.now());
    // Premier rafraîchissement immédiat : `now` peut dater de la main précédente
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, TICK_MS);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [endsAt]);

  return endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 0;
};
