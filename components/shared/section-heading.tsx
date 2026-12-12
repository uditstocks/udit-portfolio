"use client";

import { motion } from "framer-motion";
import { lineReveal, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  className?: string;
  id?: string;
}

/**
 * Section title with an optional eyebrow and a mask reveal.
 * The wrapper (not the masked title) is what is watched for scrolling into
 * view: a title that starts pushed down inside its mask is mostly hidden, so
 * on a phone it never reached the "30% visible" mark and never appeared.
 */
export function SectionHeading({ title, eyebrow, className, id }: SectionHeadingProps) {
  return (
    <motion.div
      className={cn("flex flex-col gap-4", className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {eyebrow && (
        <motion.span
          className="eyebrow"
          variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
        >
          {eyebrow}
        </motion.span>
      )}
      <div className="overflow-hidden pb-[0.06em]">
        <motion.h2 id={id} className="display-title" variants={lineReveal}>
          {title}
        </motion.h2>
      </div>
    </motion.div>
  );
}
