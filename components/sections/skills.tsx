"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { getIcon } from "@/lib/icons";
import { sections, skills, skillsCopy } from "@/lib/data";
import { cardReveal, staggerContainer, viewportSoft } from "@/lib/motion";

/** What I'm best at, as a bento grid. From the résumé. */
export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={skillsCopy.eyebrow} title={sections.skills} className="mb-10" />

        <motion.div
          className="bento"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSoft}
        >
          {skills.map((skill) => {
            const Icon = getIcon(skill.icon);
            return (
              <motion.article
                key={skill.title}
                variants={cardReveal}
                className="bento-card"
                data-wide={skill.wide || undefined}
                style={{ "--accent-c": skill.accent } as React.CSSProperties}
              >
                <span className="bento-glow" aria-hidden="true" />
                <span className="bento-icon">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="bento-title">{skill.title}</h3>
                <p className="bento-line">{skill.line}</p>
                <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${skill.title}: tools`}>
                  {skill.tools.map((tool) => (
                    <li key={tool} className="bento-chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
