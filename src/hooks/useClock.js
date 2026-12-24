import { useSyncExternalStore } from "react";

// Plain arithmetic instead of toLocaleTimeString, whose first call blocks a phone for over 200 ms
// while the browser loads its time zone data. Shifting the clock and reading UTC gives local HH:MM.
const fmt = (offsetMinutes) => new Date(Date.now() + offsetMinutes * 60000).toISOString().slice(11, 16);

const subscribe = (onTick) => {
  const id = setInterval(onTick, 30000);
  return () => clearInterval(id);
};

// Live HH:MM at a fixed offset from UTC (fine for India, which has no clock changes), refreshed every 30s.
// Returns null until the page runs in the browser, so the prerendered HTML never shows a frozen
// or placeholder time; callers render "City · IST" until then and add the time once it exists.
export default function useClock(utcOffsetMinutes) {
  return useSyncExternalStore(subscribe, () => fmt(utcOffsetMinutes), () => null);
}
