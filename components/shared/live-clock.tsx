"use client";

import { useEffect, useState } from "react";

/** "00:18 IST": the local time where I am, ticking every 30 seconds. */
export function LiveClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  if (!time) return null;
  return (
    <span className="tabular-nums">
      {time} {label}
    </span>
  );
}
