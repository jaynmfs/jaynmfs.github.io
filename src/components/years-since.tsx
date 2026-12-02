'use client';

import { useEffect, useState } from 'react';
import { fullYearsSince } from '@/lib/dates';

/**
 * The full years since `since`. The page is built ahead of time with `built`; each visitor's
 * browser works the number out again from that day's date and counts up to it once. Without
 * JavaScript, or with reduced motion, the number simply shows.
 */
export function YearsSince({ since, built }: { since: string; built: number }) {
  const [years, setYears] = useState(built);
  useEffect(() => {
    const target = fullYearsSince(since, new Date());
    if (target < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setYears(target);
      return;
    }
    let begin: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      begin ??= now;
      const progress = Math.min(1, (now - begin) / 900);
      // Starts fast and slows towards the end.
      setYears(1 + Math.round((1 - (1 - progress) ** 3) * (target - 1)));
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    // Browsers pause animation frames in background tabs, and search engines may render the page
    // without them; the real number still shows after a second.
    const settle = setTimeout(() => {
      cancelAnimationFrame(frame);
      setYears(target);
    }, 1000);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, [since]);
  return <span className="years">{years}</span>;
}
