"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** Any text; every whole number in it counts up, e.g. "60-70%" or "1,024". */
  value: string;
  /** Count from this instead of 0 (for a single number). */
  from?: number;
  duration?: number;
  className?: string;
}

const NUMBER = /\d[\d,]*/g;
const format = (n: number, withCommas: boolean) =>
  withCommas ? Math.round(n).toLocaleString("en-US") : String(Math.round(n));

/** Counts the numbers inside `value` up from zero the first time it scrolls into view. */
export function CountUp({ value, from = 0, duration = 1.4, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [text, setText] = useState(value);

  useEffect(() => {
    if (!inView || reduce) {
      setText(value);
      return;
    }
    const parts = [...value.matchAll(NUMBER)].map((m) => ({
      raw: m[0],
      target: Number(m[0].replace(/,/g, "")),
      commas: m[0].includes(","),
    }));
    if (parts.length === 0) return;

    const controls = animate(0, 1, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (t) => {
        let i = 0;
        setText(
          value.replace(NUMBER, () => {
            const p = parts[i++];
            const start = parts.length === 1 ? from : 0;
            return format(start + (p.target - start) * t, p.commas);
          }),
        );
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, from, duration]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
