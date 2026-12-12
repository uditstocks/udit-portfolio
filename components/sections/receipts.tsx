"use client";

import { motion } from "framer-motion";
import { CountUp } from "@/components/shared/count-up";
import { SectionHeading } from "@/components/shared/section-heading";
import { receipts } from "@/lib/data";
import { cardReveal, staggerContainer, viewportSoft } from "@/lib/motion";

interface ReceiptsProps {
  proof: { value: string; label: string }[];
  mergedAt: string[];
  reviewAt: string[];
}

/** Proof in numbers, then a moving strip of every company that has my code. */
export function Receipts({ proof, mergedAt, reviewAt }: ReceiptsProps) {
  const names = [
    ...mergedAt.map((name) => ({ name, state: "merged" as const })),
    ...reviewAt.filter((n) => !mergedAt.includes(n)).map((name) => ({ name, state: "review" as const })),
  ];

  return (
    <section id="receipts" className="section !pb-[6vh]">
      <div className="container-x">
        <SectionHeading eyebrow={receipts.eyebrow} title={receipts.title} className="mb-10" />

        <motion.ul
          className="receipt-stats"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSoft}
        >
          {proof.map((item) => (
            <motion.li key={item.label} variants={cardReveal} className="receipt-stat">
              <CountUp value={item.value} className="receipt-value" />
              <span className="receipt-label">{item.label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* every company that has merged or is reviewing my code */}
      <div className="marquee mt-12" aria-label={`Fixes merged at ${mergedAt.join(", ")}`}>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-group" aria-hidden={copy === 1 || undefined}>
              {names.map(({ name, state }) => (
                <li key={`${copy}-${name}`} className="marquee-item" data-state={state}>
                  <span className="marquee-dot" aria-hidden="true" />
                  {name}
                  <span className="marquee-tag">
                    {state === "merged" ? receipts.mergedLabel : receipts.reviewLabel}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
