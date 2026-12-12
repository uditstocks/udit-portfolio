"use client";

import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { CountUp } from "@/components/shared/count-up";
import { SectionHeading } from "@/components/shared/section-heading";
import { activityCopy, personal, sections } from "@/lib/data";
import type { Contributions } from "@/lib/github";

/** My GitHub year as a grid of dots that ripples in, week by week. */
export function Activity({ data }: { data: Contributions }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  // Split into weeks (columns), Sunday first, like GitHub.
  const weeks: Contributions["days"][] = [];
  data.days.forEach((day, i) => {
    if (i % 7 === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  });
  const active = data.days.filter((d) => d.level > 0).length;

  return (
    <section id="activity" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={activityCopy.eyebrow} title={sections.activity} className="mb-10" />

        <div
          ref={ref}
          className="activity-grid"
          data-in={inView}
          style={{ "--weeks": weeks.length } as React.CSSProperties}
          role="img"
          aria-label={`${data.total} GitHub contributions in the last year, on ${active} different days`}
        >
          {weeks.map((week, w) =>
            week.map((day, d) => (
              <span
                key={day.date}
                className="activity-dot"
                data-level={day.level}
                data-old={w < weeks.length - 26}
                style={
                  {
                    gridRow: d + 1,
                    "--col": w + 1,
                    "--col-m": Math.max(w - (weeks.length - 26), 0) + 1,
                    "--i": w,
                  } as React.CSSProperties
                }
                title={day.date}
              />
            )),
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
          <p className="activity-caption">
            <CountUp value={data.total.toLocaleString("en-US")} className="text-text" /> contributions in the last
            year, on {active} different days.
          </p>
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="card-link hover:text-text"
            data-cursor="hover"
          >
            see my github <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
