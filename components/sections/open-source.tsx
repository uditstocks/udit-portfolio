"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useRef, useState } from "react";
import { CountUp } from "@/components/shared/count-up";
import { SectionHeading } from "@/components/shared/section-heading";
import { openSourceCopy, personal, sections } from "@/lib/data";
import type { OssEntry, OssView } from "@/lib/oss";
import { cardReveal, staggerContainer, viewportSoft } from "@/lib/motion";

type Filter = "all" | "merged" | "open";

function Stamp({ entry }: { entry: OssEntry }) {
  return (
    <span className="stamp" data-state={entry.state}>
      {entry.state === "merged" ? (
        <>
          <Check size={13} strokeWidth={3} /> merged
        </>
      ) : (
        "in review"
      )}
    </span>
  );
}

export function OpenSource({ view }: { view: OssView }) {
  const [filter, setFilter] = useState<Filter>("all");
  const wallRef = useRef<HTMLDivElement>(null);
  const wallIn = useInView(wallRef, { once: true, amount: 0.15 });

  const tiles = view.ledger.filter((e) => filter === "all" || e.state === filter);
  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "all", count: view.ledger.length },
    { key: "merged", label: "merged", count: view.mergedCount },
    { key: "open", label: "in review", count: view.openCount },
  ];

  return (
    <section id="open-source" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={openSourceCopy.eyebrow} title={sections.openSource} className="mb-4" />
        <p className="mb-10 max-w-2xl text-lg text-muted">{openSourceCopy.intro}</p>
      </div>

      {/* the four strongest fixes, as big coloured cards */}
      <motion.div
        className="project-rail"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSoft}
      >
        {view.featured.map((entry) => {
          const story = entry.story!;
          return (
            <motion.article
              key={entry.key}
              variants={cardReveal}
              className="project-card fix-card"
              style={{ "--card": story.accent ?? "#e5e5e5" } as React.CSSProperties}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="project-title">{entry.company}</h3>
                <Stamp entry={entry} />
              </div>
              <span className="project-meta">
                {entry.repoName} #{entry.number} · {entry.date}
              </span>

              {story.result && (
                <p className="fix-result">
                  <CountUp value={story.result} className="fix-result-value" />
                  {story.resultLabel && <span className="project-stat-label">{story.resultLabel}</span>}
                </p>
              )}

              <p className="fix-hook">{story.hook}</p>

              <div className="mt-auto pt-2">
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn project-btn-solid"
                  aria-label={`${entry.company} #${entry.number} on GitHub`}
                >
                  view the PR <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      {/* the wall: every pull request, live from GitHub */}
      <div className="container-x mt-20">
        <div className="wall-head">
          <div className="flex flex-col gap-3">
            <h3 className="wall-title">{openSourceCopy.wallTitle}</h3>
            <p className="max-w-xl text-muted">{openSourceCopy.wallIntro}</p>
          </div>
          <div className="wall-tabs" role="tablist" aria-label="Filter pull requests">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                className="wall-tab"
                data-on={filter === tab.key}
                data-kind={tab.key}
                onClick={() => setFilter(tab.key)}
              >
                <CountUp value={String(tab.count)} className="wall-tab-count" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div ref={wallRef} className="wall" data-in={wallIn} layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {tiles.map((entry, i) => (
              <motion.a
                key={entry.key}
                layout
                href={entry.url}
                target="_blank"
                rel="noreferrer"
                className="wall-tile"
                data-state={entry.state}
                data-cursor="hover"
                style={{ "--i": i } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                title={entry.story?.hook ?? entry.title}
              >
                <span className="wall-company">{entry.company}</span>
                <span className="wall-num">
                  #{entry.number} · {entry.repoName}
                </span>
                <span className="wall-hook">{entry.story?.hook ?? entry.title}</span>
                <span className="wall-foot">
                  <Stamp entry={entry} />
                  <span className="wall-date">{entry.date}</span>
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <span className="os-live">
            <span className="os-live-dot" aria-hidden="true" />
            {view.source === "live" ? "live from GitHub" : "from GitHub"} · {view.asOf}
          </span>
          <a
            href={`https://github.com/pulls?q=is%3Apr+author%3A${personal.githubHandle}+is%3Apublic`}
            target="_blank"
            rel="noreferrer"
            className="card-link hover:text-text"
            data-cursor="hover"
          >
            check them on github <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
