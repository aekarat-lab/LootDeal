import { priceHistoryData } from '../data/priceHistory';
import type { Edition, Platform } from '../types/game';
import type { PriceHistoryEntry } from '../types/priceHistory';

export const priceHistoryService = {
  // Swap the implementation for an API adapter; keep normalized entries at this boundary.
  async list(gameId: string, platform: Platform, edition: Edition): Promise<PriceHistoryEntry[]> {
    return (priceHistoryData[`${gameId}:${platform}:${edition}`] ?? []).map(entry => ({...entry}));
  },
};
