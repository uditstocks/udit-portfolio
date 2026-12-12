"use client";

import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeOutExpo } from "@/lib/motion";

interface NameCatProps {
  lines: string[];
  /** Replaces {merged} in the lines. */
  merged: number;
  /** Start the intro once the page is ready. */
  ready: boolean;
}

const EYE_X = 3.2; // how far the pupils can move, in SVG units
const EYE_Y = 2.2;
const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * A black cat that sits next to my name. Its eyes follow the cursor (or the
 * last tap on a phone, and look around on their own when nothing happens),
 * it blinks, swishes its tail, and when tapped it jumps and says something.
 */
export function NameCat({ lines, merged, ready }: NameCatProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 220, damping: 22 });
  const sy = useSpring(py, { stiffness: 220, damping: 22 });
  const body = useAnimationControls();
  const [blink, setBlink] = useState(false);
  const [surprised, setSurprised] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const taps = useRef(0);
  const lastMove = useRef(0);
  const bubbleTimer = useRef<number | undefined>(undefined);

  // Eyes follow the pointer anywhere on the page.
  useEffect(() => {
    if (reduce) return;
    const look = (x: number, y: number) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.38;
      px.set(clamp((x - cx) / 260) * EYE_X);
      py.set(clamp((y - cy) / 260) * EYE_Y);
      lastMove.current = performance.now();
    };
    const onMove = (e: PointerEvent) => look(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, [reduce, px, py]);

  // Look around when nobody is moving, and blink now and then.
  useEffect(() => {
    if (reduce) return;
    const wander = window.setInterval(() => {
      if (performance.now() - lastMove.current < 3000) return;
      px.set((Math.random() * 2 - 1) * EYE_X);
      py.set((Math.random() * 2 - 1) * EYE_Y * 0.6);
    }, 2200);
    let t = 0;
    const scheduleBlink = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        scheduleBlink();
      }, 2600 + Math.random() * 3000);
    };
    scheduleBlink();
    return () => {
      window.clearInterval(wander);
      window.clearTimeout(t);
    };
  }, [reduce, px, py]);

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
    setSurprised(true);
    window.setTimeout(() => setSurprised(false), 650);
    if (!reduce) {
      body.start({
        y: [0, -22, 0, -6, 0],
        scaleY: [1, 1.06, 0.9, 1.02, 1],
        transition: { duration: 0.75, ease: "easeOut" },
      });
    }
  };

  const eyeScale = blink ? 0.08 : surprised ? 1.25 : 1;

  return (
    <span ref={ref} className="name-cat">
      <motion.button
        type="button"
        className="name-cat-btn"
        aria-label="Tap the cat"
        onClick={boop}
        initial={{ opacity: 0, y: 30 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.75 }}
      >
        <motion.svg
          viewBox="0 0 120 130"
          className="name-cat-svg"
          animate={body}
          style={{ originY: 1 }}
          aria-hidden="true"
        >
          <defs>
            <filter id="cat-eye-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* tail */}
          <g className="name-cat-tail">
            <path d="M80 121 C 104 121, 113 100, 104 82 C 99 72, 106 64, 112 69" className="cat-tail-rim" />
            <path d="M80 121 C 104 121, 113 100, 104 82 C 99 72, 106 64, 112 69" className="cat-tail" />
          </g>

          {/* silhouette: drawn twice so the light rim only shows on the outside */}
          <g className="cat-rim">
            <path d="M36 126 C 27 102, 33 80, 48 71 L 72 71 C 87 80, 93 102, 84 126 Z" />
            <ellipse cx="60" cy="49" rx="31" ry="26.5" />
            <motion.path d="M32 41 L 35 10 L 56 27 Z" animate={{ rotate: surprised ? -8 : 0 }} />
            <motion.path d="M88 41 L 85 10 L 64 27 Z" animate={{ rotate: surprised ? 8 : 0 }} />
            <ellipse cx="49" cy="126" rx="9" ry="4.6" />
            <ellipse cx="71" cy="126" rx="9" ry="4.6" />
          </g>
          <g className="cat-fill">
            <path d="M36 126 C 27 102, 33 80, 48 71 L 72 71 C 87 80, 93 102, 84 126 Z" />
            <ellipse cx="60" cy="49" rx="31" ry="26.5" />
            <motion.path d="M32 41 L 35 10 L 56 27 Z" animate={{ rotate: surprised ? -8 : 0 }} />
            <motion.path d="M88 41 L 85 10 L 64 27 Z" animate={{ rotate: surprised ? 8 : 0 }} />
            <ellipse cx="49" cy="126" rx="9" ry="4.6" />
            <ellipse cx="71" cy="126" rx="9" ry="4.6" />
          </g>
          <path d="M37 35 L 38.5 17 L 51 28 Z" className="cat-ear-in" />
          <path d="M83 35 L 81.5 17 L 69 28 Z" className="cat-ear-in" />

          {/* eyes */}
          {[47, 73].map((cx) => (
            <motion.g
              key={cx}
              animate={{ scaleY: eyeScale, scaleX: surprised ? 1.15 : 1 }}
              transition={{ duration: blink ? 0.07 : 0.2 }}
            >
              <ellipse cx={cx} cy="49" rx="8.6" ry="7.6" className="cat-eye" filter="url(#cat-eye-glow)" />
              <motion.g style={{ x: sx, y: sy }}>
                <ellipse cx={cx} cy="49" rx="2.3" ry="6" className="cat-pupil" />
                <circle cx={cx + 2.2} cy="45.6" r="1.4" className="cat-shine" />
              </motion.g>
            </motion.g>
          ))}

          {/* nose, mouth, whiskers */}
          <path d="M57 60.5 L 63 60.5 L 60 64 Z" className="cat-nose" />
          <path d="M60 64 Q 57 67.5 53.5 65.5 M60 64 Q 63 67.5 66.5 65.5" className="cat-mouth" />
          <path d="M42 61 L 18 57 M42 64.5 L 19 67 M78 61 L 102 57 M78 64.5 L 101 67" className="cat-whisker" />
        </motion.svg>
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
