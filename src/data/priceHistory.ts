import { games } from './games';
import type { PriceHistoryEntry } from '../types/priceHistory';

// Demonstration observations, not live or verified store prices.
const observations = [
  ['2025-03-01', 1], ['2025-06-12', .88], ['2025-09-23', .96],
  ['2025-12-20', .81], ['2026-03-10', .94], ['2026-04-14', .83],
  ['2026-05-19', .9], ['2026-06-12', .76744], ['2026-07-03', .87],
  ['2026-08-12', .94], ['2026-08-28', .89], ['2026-09-05', .93],
  ['2026-09-12', .97], ['2026-09-23', 1],
] as const;
export const priceHistoryData: Record<string, PriceHistoryEntry[]> = {};
for (const game of games) {
  for (const platform of game.platforms) {
    for (const edition of game.editions) {
      const offers = game.stores.filter(offer => offer.platform === platform && offer.edition === edition && offer.inStock).sort((a,b) => a.price-b.price);
      if (!offers.length) continue;
      const best = offers[0];
      // One catalog entry deliberately demonstrates unavailable history.
      priceHistoryData[`${game.id}:${platform}:${edition}`] = game.slug === 'hades' ? [] : observations.map(([date,factor],index) => ({
        date,
        price: Math.round(best.price * factor),
        store: index === observations.length-1 || index === 7 ? best.store : offers[index % offers.length].store,
      }));
    }
  }
}
