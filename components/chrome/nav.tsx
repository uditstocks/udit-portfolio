"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { navCta, navLinks, personal } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";
import { openContact } from "@/lib/contact";

/**
 * Floating pill nav: always in thumb reach on a phone, with the "hire me"
 * button one tap away. It tucks up while you scroll down and comes back as
 * soon as you scroll up.
 */
export function Nav() {
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Hide on scroll down, show on scroll up (never hidden near the top).
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const link of navLinks) {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -24, duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.header
      className="nav-pill-wrap"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -90 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.5, ease: easeOutExpo }}
    >
      <nav className="nav-pill" aria-label="Primary">
        <button type="button" onClick={toTop} className="nav-mono" aria-label="Back to top">
          {personal.monogram}
        </button>

        {navLinks.map((link) => (
          <button
            key={link.href}
            type="button"
            onClick={() => scrollTo(link.href)}
            className="nav-link"
            data-active={active === link.href}
          >
            {link.label}
          </button>
        ))}

        <span className="hidden sm:inline-flex">
          <ThemeToggle />
        </span>

        <button type="button" onClick={openContact} className="nav-cta">
          {navCta.label}
        </button>
      </nav>
    </motion.header>
  );
}
