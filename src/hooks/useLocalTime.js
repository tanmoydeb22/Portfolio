import { useEffect, useState } from 'react';
import { SITE_META } from '../data/data';

function formatDhakaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: SITE_META.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function useLocalTime() {
  const [time, setTime] = useState(formatDhakaTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatDhakaTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
