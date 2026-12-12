"use client";

import { useEffect, useState } from "react";
import { CountUp } from "@/components/shared/count-up";
import { cn } from "@/lib/utils";

/** Set once this browser has been counted, so a person counts one time. */
const SEEN_KEY = "pf-visited";
/** Where the counter started; the display counts up from here. */
const START = 933;

/**
 * "1,024 visitors": the real, live number of people who have visited.
 * A new browser adds one (on the live site only, see app/api/views);
 * a returning one just reads the total.
 */
export function VisitorCounter({ className }: { className?: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* private mode: treat as new */
    }

    const controller = new AbortController();
    fetch("/api/views", { method: seen ? "GET" : "POST", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { count?: number } | null) => {
        if (typeof json?.count !== "number") return;
        setCount(json.count);
        if (!seen) {
          try {
            localStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* ignore */
          }
        }
      })
      .catch(() => {
        /* the counter is a nice-to-have: hide it on any error */
      });
    return () => controller.abort();
  }, []);

  if (count === null) return null;

  return (
    <span className={cn("visitor-counter", className)}>
      <span className="visitor-dot" aria-hidden="true" />
      <CountUp value={count.toLocaleString("en-US")} from={START} className="tabular-nums" />
      <span>visitors</span>
    </span>
  );
}
