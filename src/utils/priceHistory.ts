import type { HistoryPeriod, PriceHistoryEntry } from '../types/priceHistory';

export function normalizeHistory(entries: PriceHistoryEntry[]): PriceHistoryEntry[] {
  return entries.filter(entry => {
    const timestamp = Date.parse(`${entry.date}T00:00:00Z`);
    return /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && Number.isFinite(timestamp)
      && new Date(timestamp).toISOString().slice(0,10) === entry.date
      && Number.isFinite(entry.price) && entry.price >= 0;
  }).sort((a,b) => a.date.localeCompare(b.date));
}
export function lowestHistory(entries: PriceHistoryEntry[]): PriceHistoryEntry | undefined {
  return entries.reduce<PriceHistoryEntry | undefined>((lowest,entry) => !lowest || entry.price < lowest.price ? entry : lowest, undefined);
}
export function filterHistory(entries: PriceHistoryEntry[], period: HistoryPeriod, now = new Date()): PriceHistoryEntry[] {
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  const end = Date.parse(`${today}T00:00:00Z`);
  if (period === 'ทั้งหมด') return entries.filter(entry => Date.parse(entry.date) <= end);
  const months = { '1M':1, '3M':3, '6M':6, '1Y':12 }[period];
  const start = new Date(end);
  const day = start.getUTCDate();
  start.setUTCDate(1);
  start.setUTCMonth(start.getUTCMonth()-months);
  const lastDay = new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+1,0)).getUTCDate();
  start.setUTCDate(Math.min(day,lastDay));
  return entries.filter(entry => {const time=Date.parse(entry.date);return time>=start.getTime() && time<=end});
}
export function historyDate(date: string, short = false) {
  return new Intl.DateTimeFormat('th-TH-u-ca-gregory', {day:'numeric',month:'short',...(short?{}:{year:'numeric'}),timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`));
}
