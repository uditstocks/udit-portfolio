"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, FileText, Linkedin } from "lucide-react";
import { Magnetic } from "@/components/shared/magnetic";
import { CatSticker } from "@/components/shared/cat-sticker";
import { LiveClock } from "@/components/shared/live-clock";
import { ThemeToggle } from "@/components/chrome/theme-toggle";
import { getIcon } from "@/lib/icons";
import { contact, contactLinks, personal } from "@/lib/data";
import { easeOutExpo, lineReveal, staggerContainer, viewportSoft } from "@/lib/motion";

export function Contact({ year }: { year: number }) {
  const lenis = useLenis();

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="section contact-section !pb-0 relative">
      {/* grab and fling the cats; they spring back */}
      <CatSticker
        src="/cats/contact.gif"
        position="right-[5vw] top-[6vh]"
        size={150}
        rotate={6}
        draggable
        visibilityClass="hidden lg:block"
      />
      <CatSticker
        src="/cats/skills.png"
        position="right-[4vw] top-[3vh]"
        size={84}
        rotate={-10}
        floatDelay={0.6}
        draggable
        visibilityClass="block lg:hidden"
      />

      <div className="container-x">
        <motion.span
          className="eyebrow mb-8 flex w-fit"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 0.6 }}
        >
          {contact.eyebrow}
        </motion.span>

        <motion.div initial="hidden" whileInView="visible" viewport={viewportSoft} className="overflow-hidden pb-[0.08em]">
          <motion.h2 className="contact-title" variants={lineReveal}>
            {contact.headline}
          </motion.h2>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 0.7, ease: easeOutExpo }}
        >
          <Magnetic strength={0.25}>
            <a href={contact.primaryCta.href} className="pill pill-brand">
              {contact.primaryCta.label} <ArrowUpRight size={18} />
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="pill">
              <FileText size={17} /> résumé
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="pill">
              <Linkedin size={17} /> linkedin
            </a>
          </Magnetic>
        </motion.div>

        {/* the spec sheet */}
        <motion.dl
          className="spec"
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSoft}
        >
          {contact.rows.map((row) => (
            <motion.div key={row.label} className="spec-row" variants={specRow}>
              <dt className="spec-label">{row.label}</dt>
              <dd className="spec-value">
                {"live" in row && row.live && <span className="status-dot mr-2.5" aria-hidden="true" />}
                {row.value}
                {"clockZone" in row && row.clockZone && (
                  <span className="text-muted">
                    {" · "}
                    <LiveClock timeZone={row.clockZone} label={personal.timezoneLabel} />
                  </span>
                )}
              </dd>
            </motion.div>
          ))}
          <motion.div className="spec-row" variants={specRow}>
            <dt className="spec-label">email</dt>
            <dd className="spec-value">
              <a href={`mailto:${personal.email}`} className="spec-link" data-cursor="hover">
                {personal.email}
              </a>
            </dd>
          </motion.div>
          <motion.div className="spec-row" variants={specRow}>
            <dt className="spec-label">elsewhere</dt>
            <dd className="spec-value flex flex-wrap gap-x-5 gap-y-2">
              {contactLinks
                .filter((l) => l.label !== "email")
                .map((link) => {
                  const Icon = getIcon(link.icon);
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      className="spec-link inline-flex items-center gap-2"
                      data-cursor="hover"
                    >
                      <Icon size={16} /> {link.label}
                    </a>
                  );
                })}
            </dd>
          </motion.div>
        </motion.dl>
      </div>

      {/* footer */}
      <div className="mt-20 border-t border-border">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-muted">
          <span>
            © {year} {personal.name}
          </span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button type="button" onClick={toTop} className="theme-toggle" aria-label="Back to top">
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
        <div className="footer-name" aria-hidden="true">
          {personal.name}
        </div>
      </div>
    </section>
  );
}

const specRow = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOutExpo } },
};
