"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { CountUp } from "@/components/shared/count-up";
import { getIcon } from "@/lib/icons";
import { projects, sections } from "@/lib/data";
import { cardReveal, staggerContainer, viewportSoft } from "@/lib/motion";

/**
 * Bold, coloured project cards. On a phone they sit in a row you swipe
 * sideways (with dots that follow); from tablet width up they form a grid.
 */
export function Projects() {
  const railRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const onScroll = () => {
      const card = rail.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + parseFloat(getComputedStyle(rail).columnGap || "0");
      setCurrent(Math.min(projects.length - 1, Math.round(rail.scrollLeft / step)));
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => rail.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const rail = railRef.current;
    const card = rail?.children[i] as HTMLElement | undefined;
    if (!rail || !card) return;
    const pad = parseFloat(getComputedStyle(rail).paddingLeft || "0");
    rail.scrollTo({ left: card.offsetLeft - pad, behavior: "smooth" });
  };

  return (
    <section id="work" className="section">
      <div className="container-x">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="projects" title={sections.work} />
          <span className="work-counter">
            {String(projects.length).padStart(2, "0")} shipped
            <span className="md:hidden"> · swipe →</span>
          </span>
        </div>
      </div>

      <motion.div
        ref={railRef}
        className="project-rail"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSoft}
      >
        {projects.map((project) => {
          const Icon = getIcon(project.icon);
          return (
            <motion.article
              key={project.id}
              variants={cardReveal}
              className="project-card"
              style={{ "--card": project.accent } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <span className="project-meta">
                  {project.index} / {project.year}
                </span>
                <span className="project-icon">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="project-kicker">{project.subtitle}</span>
                <h3 className="project-title">{project.title}</h3>
              </div>

              <p className="project-desc">{project.description}</p>

              {project.stat && (
                <p className="project-stat">
                  <CountUp value={project.stat.value} className="project-stat-value" />
                  <span className="project-stat-label">{project.stat.label}</span>
                </p>
              )}

              <div className="mt-auto flex flex-col gap-5">
                <ul className="flex flex-wrap gap-2" aria-label="Built with">
                  {project.tech.map((t) => (
                    <li key={t} className="project-chip">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2.5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn project-btn-solid"
                      aria-label={`${project.title}: code on GitHub`}
                    >
                      <Github size={16} /> code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-btn"
                      aria-label={`${project.title}: live site`}
                    >
                      live <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <div className="rail-dots md:hidden" role="tablist" aria-label="Projects">
        {projects.map((project, i) => (
          <button
            key={project.id}
            type="button"
            role="tab"
            aria-selected={current === i}
            aria-label={project.title}
            className="rail-dot"
            data-on={current === i}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
