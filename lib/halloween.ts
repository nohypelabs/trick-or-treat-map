/**
 * Halloween night is October 31 at 18:00 local time. After that moment has
 * passed, the countdown targets next year's Halloween.
 */
export function nextHalloween(from: Date = new Date()): Date {
  const year = from.getFullYear();
  const thisYear = new Date(year, 9, 31, 18, 0, 0); // month is 0-based: 9 = October
  if (from.getTime() <= thisYear.getTime()) return thisYear;
  return new Date(year + 1, 9, 31, 18, 0, 0);
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export function countdownParts(target: Date, now: Date = new Date()): CountdownParts {
  const totalSeconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, totalSeconds };
}
