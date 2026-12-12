"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";

export interface TerminalEntry {
  repo: string;
  number: number;
  /** "9 Dec" */
  date: string;
  url: string;
}

interface MergeTerminalProps {
  entries: TerminalEntry[];
  mergedCount: number;
  openCount: number;
  ready: boolean;
}

/** A terminal that prints my merged pull requests, one line at a time (live data). */
export function MergeTerminal({ entries, mergedCount, openCount, ready }: MergeTerminalProps) {
  const start = 1.3;
  const step = 0.16;
  const done = start + entries.length * step + 0.2;

  return (
    <motion.div
      className="term"
      initial={{ opacity: 0, y: 30 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, ease: easeOutExpo, delay: 1 }}
    >
      <div className="term-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>~/receipts</em>
      </div>
      <div className="term-body">
        <p>
          <span className="term-prompt">$</span> gh pr list --author {personal.githubHandle} --merged
        </p>
        {entries.map((e, i) => (
          <motion.a
            key={`${e.repo}#${e.number}`}
            href={e.url}
            target="_blank"
            rel="noreferrer"
            className="term-line"
            data-cursor="hover"
            initial={{ opacity: 0, x: -10 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.35, delay: start + i * step }}
          >
            <span className="term-ok">✓</span>
            <span className="term-repo">{e.repo}</span>
            <span className="term-num">#{e.number}</span>
            <span className="term-date">{e.date}</span>
          </motion.a>
        ))}
        <motion.p
          className="term-sum"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 0.4, delay: done }}
        >
          {mergedCount} merged · {openCount} in review
        </motion.p>
        <p>
          <span className="term-prompt">$</span> <span className="term-cursor" aria-hidden="true" />
        </p>
      </div>
    </motion.div>
  );
}
