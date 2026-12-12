"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { openSourceCopy, personal, sections } from "@/lib/data";
import type { OssEntry, OssView } from "@/lib/oss";
import { cardReveal, staggerContainer, viewportSoft } from "@/lib/motion";

function StatusChip({ entry }: { entry: OssEntry }) {
  return (
    <span className="os-chip" data-state={entry.state}>
      <span className="os-chip-dot" aria-hidden="true" />
      {entry.state === "merged" ? "merged" : "in review"}
    </span>
  );
}

export function OpenSource({ view }: { view: OssView }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="open-source" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={openSourceCopy.eyebrow}
          title={sections.openSource}
          className="mb-4"
        />
        <p className="mb-10 max-w-2xl text-lg text-muted">{openSourceCopy.intro}</p>

        {/* the best fixes, one line each */}
        <motion.div
          className="os-grid"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSoft}
        >
          {view.featured.map((entry) => {
            const story = entry.story!;
            return (
              <motion.a
                key={entry.key}
                href={entry.url}
                target="_blank"
                rel="noreferrer"
                variants={cardReveal}
                className="os-card group"
                data-cursor="hover"
              >
                <span className="os-card-accent" aria-hidden />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-baseline gap-2.5">
                    <span className="text-base font-medium">{entry.company}</span>
                    <span className="font-mono text-xs text-muted">
                      {entry.repoName} #{entry.number}
                    </span>
                  </span>
                  <StatusChip entry={entry} />
                </div>

                {story.result && (
                  <p className="os-result">
                    <span className="os-result-value">{story.result}</span>
                    {story.resultLabel && (
                      <span className="os-result-label">{story.resultLabel}</span>
                    )}
                  </p>
                )}

                <h3 className="mt-5 flex-1 text-lg font-medium leading-snug">{story.hook}</h3>

                <span className="card-link mt-6 group-hover:text-text">
                  view pull request
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        {/* everything else, folded away until asked for */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <button
            type="button"
            className="pill"
            aria-expanded={showAll}
            aria-controls="os-ledger"
            onClick={() => setShowAll((open) => !open)}
          >
            {showAll ? "hide the list" : `see all ${view.ledger.length} pull requests`}
            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
            />
          </button>
          <span className="os-live">
            <span className="os-live-dot" aria-hidden="true" />
            {view.source === "live" ? "live from GitHub" : "from GitHub"} · {view.asOf}
          </span>
        </div>

        <ul className="os-ledger mt-6" id="os-ledger" hidden={!showAll}>
          {view.ledger.map((entry) => (
            <li key={entry.key}>
              <a
                href={entry.url}
                target="_blank"
                rel="noreferrer"
                className="os-row group"
                data-cursor="hover"
              >
                <StatusChip entry={entry} />
                <span className="os-row-company">{entry.company}</span>
                <span className="os-row-text">{entry.story?.hook ?? entry.title}</span>
                <span className="os-row-meta">
                  {entry.repoName} #{entry.number} · {entry.date}
                </span>
                <ArrowUpRight
                  size={16}
                  className="os-row-arrow transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
          <li className="pt-5">
            <a
              href={`https://github.com/pulls?q=is%3Apr+author%3A${personal.githubHandle}+is%3Apublic`}
              target="_blank"
              rel="noreferrer"
              className="card-link hover:text-text"
              data-cursor="hover"
            >
              check them on github <ArrowUpRight size={16} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
