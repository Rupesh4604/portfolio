import { useEffect, useState } from "react";

const fmt = (tz) =>
  new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });

// Live HH:MM in the given time zone, refreshed every 30s.
// Returns null until the page runs in the browser, so the prerendered HTML never shows a frozen
// or placeholder time; callers render "City · IST" until then and add the time once it exists.
export default function useClock(timeZone) {
  const [time, setTime] = useState(null);
  useEffect(() => {
    setTime(fmt(timeZone));
    const id = setInterval(() => setTime(fmt(timeZone)), 30000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}
