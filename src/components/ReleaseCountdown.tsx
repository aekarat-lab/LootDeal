import { useEffect, useState } from 'react';
import { daysUntilRelease } from '../utils/releaseCountdown';

export default function ReleaseCountdown({ releaseDate }: { releaseDate?: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!releaseDate) return;
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [releaseDate]);
  const days = daysUntilRelease(releaseDate, now);
  if (days === null) return null;
  return <span className="release-countdown">{days === 0 ? 'กำหนดวางจำหน่ายวันนี้' : `เหลืออีก ${days.toLocaleString('th-TH')} วัน`}</span>;
}
