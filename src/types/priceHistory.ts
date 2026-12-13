export interface PriceHistoryEntry {
  date: string;
  price: number;
  store: string;
}
export type HistoryPeriod = '1M' | '3M' | '6M' | '1Y' | 'ทั้งหมด';
