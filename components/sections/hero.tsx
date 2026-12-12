"use client";

import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/shared/magnetic";
import { VisitorCounter } from "@/components/shared/visitor-counter";
import { useReady } from "@/components/providers";
import { hero, personal } from "@/lib/data";
import { easeOutExpo, repelSpring } from "@/lib/motion";

const REPEL_RADIUS = 240; // px: how close a finger or cursor scares the cat
const REPEL_MAX = 150; // px: how far it darts

interface HeroProps {
  mergedCount: number;
  /** Companies that merged a fix, live from GitHub. */
  mergedAt: string[];
}

const letters = (text: string) => Array.from(text);

export function Hero({ mergedCount, mergedAt }: HeroProps) {
  const { ready } = useReady();
  const reduce = useReducedMotion();
  const anchorRef = useRef<HTMLDivElement>(null);
  const vh = useRef(800);

  /* ---------- the sheet slides over a hero that shrinks back ---------- */
  const { scrollY } = useScroll();
  useEffect(() => {
    const measure = () => (vh.current = window.innerHeight);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const progress = useTransform(scrollY, (v) => Math.min(Math.max(v / vh.current, 0), 1));
  const scale = useTransform(progress, [0, 1], [1, 0.88]);
  const radius = useTransform(progress, [0, 0.12], [0, 32]);
  const veil = useTransform(progress, [0, 1], [0, 0.65]);
  const lift = useTransform(progress, [0, 1], [0, -70]);

  /* ---------- the cat: runs from your finger, talks when tapped ---------- */
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, repelSpring);
  const sy = useSpring(y, repelSpring);
  const lean = useTransform(sx, [-REPEL_MAX, REPEL_MAX], [14, -14]);
  const cat = useAnimationControls();
  const [taps, setTaps] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);
  const [hint, setHint] = useState<"tap me" | "click me" | null>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const bubbleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(
      () => setHint(window.matchMedia("(pointer: coarse)").matches ? "tap me" : "click me"),
      2200,
    );
    return () => window.clearTimeout(t);
  }, [ready]);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
      window.clearTimeout(bubbleTimer.current);
    },
    [],
  );

  const repelFrom = (clientX: number, clientY: number) => {
    if (reduce) return;
    const rect = anchorRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = rect.left + rect.width / 2 - clientX;
    const dy = rect.top + rect.height / 2 - clientY;
    const d = Math.hypot(dx, dy);
    if (d >= REPEL_RADIUS || d === 0) {
      x.set(0);
      y.set(0);
      return;
    }
    const push = (1 - d / REPEL_RADIUS) * REPEL_MAX;
    x.set((dx / d) * push);
    y.set((dy / d) * push);
  };

  const relax = (delay = 0) => {
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      x.set(0);
      y.set(0);
    }, delay);
  };

  const boop = (e: React.PointerEvent) => {
    e.stopPropagation();
    const n = taps;
    setTaps(n + 1);
    setHint(null);
    setBubble(hero.catLines[n % hero.catLines.length].replace("{merged}", String(mergedCount)));
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), 2800);
    if (!reduce) {
      cat.start({
        y: [0, -46, 0, -12, 0],
        rotate: [0, -14, 10, -4, 0],
        scale: [1, 1.14, 0.96, 1.04, 1],
        transition: { duration: 0.9, ease: "easeOut" },
      });
    }
  };

  const show = ready ? "visible" : "hidden";

  return (
    <section
      id="top"
      className="hero-stage"
      onPointerMove={(e) => e.pointerType === "mouse" && repelFrom(e.clientX, e.clientY)}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") return;
        repelFrom(e.clientX, e.clientY);
        relax(900);
      }}
      onPointerLeave={() => relax()}
    >
      <motion.div
        className="hero-card"
        style={reduce ? undefined : { scale, borderRadius: radius }}
      >
        <div className="hero-glow" aria-hidden="true" />
        <motion.div className="hero-veil" style={{ opacity: veil }} aria-hidden="true" />

        {/* the cat */}
        <div ref={anchorRef} className="hero-cat-anchor">
          <motion.div className="h-full w-full" style={reduce ? undefined : { x: sx, y: sy, rotate: lean }}>
            <motion.button
              type="button"
              className="hero-cat"
              aria-label="Tap the cat"
              onPointerDown={boop}
              animate={cat}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.5 }}
            >
              <motion.img
                src="/cats/hero.png"
                alt=""
                draggable={false}
                className="pointer-events-none h-full w-full select-none object-contain"
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.button>

            <AnimatePresence>
              {bubble ? (
                <motion.span
                  key={bubble}
                  className="cat-bubble"
                  role="status"
                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0.55, 1] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                  >
                    {hint}
                  </motion.span>
                )
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div className="container-x hero-inner" style={reduce ? undefined : { y: lift }}>
          {/* status line */}
          <motion.div
            className="hero-status"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.05 }}
          >
            <span className="status-chip">
              <span className="status-dot" aria-hidden="true" />
              {hero.status}
            </span>
            <span className="hero-nameline">{hero.nameLine}</span>
          </motion.div>

          {/* the name, letter by letter */}
          <h1 className="hero-title" aria-label={hero.nameLines.join(" ")}>
            {hero.nameLines.map((line, li) => (
              <span key={line} className="hero-title-line" data-line={li} aria-hidden="true">
                {letters(line).map((ch, i) => (
                  <span key={i} className="inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "105%", rotate: 6 }}
                      animate={ready ? { y: "0%", rotate: 0 } : undefined}
                      transition={{ duration: 1, ease: easeOutExpo, delay: 0.15 + li * 0.18 + i * 0.05 }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <motion.div
            className="flex max-w-[620px] flex-col gap-6"
            initial="hidden"
            animate={show}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.7 } } }}
          >
            <motion.p className="hero-pitch" variants={rise}>
              {hero.pitch.lead}
              <mark className="hero-mark" data-on={ready}>
                {hero.pitch.highlight}
              </mark>
              {hero.pitch.tail}
            </motion.p>

            {mergedAt.length > 0 && (
              <motion.a href="#receipts" className="hero-receipt" variants={rise} data-cursor="hover">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  <strong>{mergedCount} fixes merged</strong> at {mergedAt.join(" · ")}
                </span>
              </motion.a>
            )}

            <motion.div className="flex flex-wrap gap-3" variants={rise}>
              <Magnetic strength={0.25}>
                <a href={hero.primaryCta.href} className="pill pill-brand">
                  {hero.primaryCta.label} <ArrowUpRight size={18} />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a href={hero.secondaryCta.href} className="pill">
                  {hero.secondaryCta.label} <ArrowDown size={18} />
                </a>
              </Magnetic>
            </motion.div>

            <motion.div className="hero-links" variants={rise}>
              <div className="flex items-center gap-1">
                <a href={personal.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                  <Github size={19} />
                </a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                  <Linkedin size={19} />
                </a>
                <a href={`mailto:${personal.email}`} className="icon-btn" aria-label="Email">
                  <Mail size={19} />
                </a>
                <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Résumé (PDF)">
                  <FileText size={19} />
                </a>
              </div>
              <VisitorCounter />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
};
