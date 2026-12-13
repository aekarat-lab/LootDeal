const DAY_MS = 86_400_000;
const bangkokDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit',
});

/** Calendar days in LootDeal's Thai timezone, not elapsed 24-hour periods. */
export function daysUntilRelease(releaseDate?: string, now = new Date()): number | null {
  if (!releaseDate || !/^\d{4}-\d{2}-\d{2}$/.test(releaseDate) || !Number.isFinite(now.getTime())) return null;
  const target = Date.parse(`${releaseDate}T00:00:00Z`);
  if (!Number.isFinite(target) || new Date(target).toISOString().slice(0, 10) !== releaseDate) return null;
  const parts = bangkokDate.formatToParts(now);
  const value = (type: string) => parts.find(part => part.type === type)!.value;
  const today = Date.parse(`${value('year')}-${value('month')}-${value('day')}T00:00:00Z`);
  const days = Math.round((target - today) / DAY_MS);
  // A passed scheduled date does not confirm that the game actually launched.
  return days < 0 ? null : days;
}
