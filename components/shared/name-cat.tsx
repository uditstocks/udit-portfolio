"use client";

import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeOutExpo } from "@/lib/motion";

interface NameCatProps {
  lines: string[];
  /** Replaces {merged} in the lines. */
  merged: number;
  /** Start the intro once the page is ready. */
  ready: boolean;
}

/**
 * My cat, sitting next to my name. It floats gently, and when tapped it
 * jumps and says something.
 */
export function NameCat({ lines, merged, ready }: NameCatProps) {
  const reduce = useReducedMotion();
  const jump = useAnimationControls();
  const [bubble, setBubble] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const taps = useRef(0);
  const bubbleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(
      () => setHint(window.matchMedia("(pointer: coarse)").matches ? "tap me" : "click me"),
      2400,
    );
    return () => window.clearTimeout(t);
  }, [ready]);

  useEffect(() => () => window.clearTimeout(bubbleTimer.current), []);

  const boop = () => {
    const n = taps.current++;
    setHint(null);
    setBubble(lines[n % lines.length].replace("{merged}", String(merged)));
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), 2800);
    if (!reduce) {
      jump.start({
        y: [0, -26, 0, -8, 0],
        rotate: [0, -10, 8, -3, 0],
        scale: [1, 1.12, 0.95, 1.03, 1],
        transition: { duration: 0.8, ease: "easeOut" },
      });
    }
  };

  return (
    <span className="name-cat">
      <motion.button
        type="button"
        className="name-cat-btn"
        aria-label="Tap the cat"
        onClick={boop}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.75 }}
      >
        <motion.span className="block h-full w-full" animate={jump}>
          <motion.img
            src="/cats/hero.png"
            alt=""
            width={498}
            height={337}
            draggable={false}
            className="name-cat-img"
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {bubble ? (
          <motion.span
            key={bubble}
            className="cat-bubble"
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
          >
            {bubble}
          </motion.span>
        ) : (
          hint && (
            <motion.span
              key="hint"
              className="cat-hint"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {hint}
            </motion.span>
          )
        )}
      </AnimatePresence>
    </span>
  );
}
