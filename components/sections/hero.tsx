"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/shared/magnetic";
import { MergeTerminal, type TerminalEntry } from "@/components/shared/merge-terminal";
import { NameCat } from "@/components/shared/name-cat";
import { VisitorCounter } from "@/components/shared/visitor-counter";
import { useReady } from "@/components/providers";
import { openContact } from "@/lib/contact";
import { hero, personal } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";

interface HeroProps {
  mergedCount: number;
  openCount: number;
  /** Companies that merged a fix, live from GitHub. */
  mergedAt: string[];
  /** Latest merged pull requests, for the terminal. */
  recentMerges: TerminalEntry[];
}

const letters = (text: string) => Array.from(text);

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
};

export function Hero({ mergedCount, openCount, mergedAt, recentMerges }: HeroProps) {
  const { ready } = useReady();
  const reduceMotion = useReducedMotion();
  const vh = useRef(800);
  // Phones scroll the hero away normally, so the shrink-back effect is for larger screens only.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const reduce = reduceMotion || narrow;

  // The sheet slides over a hero that shrinks back and dims.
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

  return (
    <section id="top" className="hero-stage">
      <motion.div className="hero-card" style={reduce ? undefined : { scale, borderRadius: radius }}>
        <div className="hero-glow" aria-hidden="true" />
        {!reduce && <motion.div className="hero-veil" style={{ opacity: veil }} aria-hidden="true" />}

        <motion.div className="container-x hero-inner" style={reduce ? undefined : { y: lift }}>
          <motion.p
            className="hero-nameline"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.05 }}
          >
            <span className="hero-nameline-dot" aria-hidden="true" />
            {hero.nameLine}
          </motion.p>

          {/* the name, letter by letter, with the cat sitting next to it */}
          <h1 className="hero-title" aria-label={hero.nameLines.join(" ")}>
            {hero.nameLines.map((line, li) => (
              <span key={line} className="hero-title-line" data-line={li}>
                {letters(line).map((ch, i) => (
                  <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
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
                {li === 0 && <NameCat lines={hero.catLines} merged={mergedCount} ready={ready} />}
              </span>
            ))}
          </h1>

          <div className="hero-lower">
            <motion.div
              className="flex max-w-[620px] flex-col gap-6"
              initial="hidden"
              animate={ready ? "visible" : "hidden"}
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
                <motion.a href="#open-source" className="hero-receipt" variants={rise} data-cursor="hover">
                  <span className="status-dot" aria-hidden="true" />
                  <span>
                    <strong>{mergedCount} fixes merged</strong> at {mergedAt.join(" · ")}
                  </span>
                </motion.a>
              )}

              <motion.div className="hero-ctas" variants={rise}>
                <Magnetic strength={0.25}>
                  <button type="button" onClick={openContact} className="pill pill-brand">
                    {hero.primaryCta.label} <ArrowUpRight size={18} />
                  </button>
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
                  <button type="button" onClick={openContact} className="icon-btn" aria-label="Email">
                    <Mail size={19} />
                  </button>
                  <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Résumé (PDF)">
                    <FileText size={19} />
                  </a>
                </div>
                <VisitorCounter />
              </motion.div>
            </motion.div>

            {recentMerges.length > 0 && (
              <div className="hero-term-slot">
                <MergeTerminal entries={recentMerges} mergedCount={mergedCount} openCount={openCount} ready={ready} />
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
