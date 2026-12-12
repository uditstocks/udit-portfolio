"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Check, Copy, FileText, Linkedin, Mail, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gmailCompose, mailto, personal } from "@/lib/data";
import { OPEN_CONTACT_EVENT } from "@/lib/contact";
import { easeOutExpo } from "@/lib/motion";

/**
 * The "let's talk" panel. A plain mailto: link does nothing on a computer
 * with no mail app set up, so this offers every way that always works:
 * copy the address, Gmail, the mail app, LinkedIn and the résumé.
 * A sheet from the bottom on phones, a card in the middle on larger screens.
 */
export function ContactDialog() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setCopied(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONTACT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, onOpen);
  }, []);

  // Lock the page, focus the panel, close on Escape; give focus back after.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      returnFocus.current?.focus?.();
    };
  }, [open, lenis, close]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
    } catch {
      // Older browsers: select a hidden field and copy.
      const field = document.createElement("textarea");
      field.value = personal.email;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="talk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={close}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="talk-title"
            className="talk-panel"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
          >
            <span className="talk-grip" aria-hidden="true" />
            <button type="button" className="talk-close" aria-label="Close" onClick={close}>
              <X size={18} />
            </button>

            <h2 id="talk-title" className="talk-title">
              Let&apos;s talk.
            </h2>
            <p className="talk-sub">Email is the fastest way to reach me. I read every message.</p>

            <button type="button" className="talk-email" onClick={copy} data-autofocus>
              <span className="truncate">{personal.email}</span>
              <span className="talk-copy" data-copied={copied}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "copied" : "copy"}
              </span>
            </button>

            <div className="talk-grid">
              <a href={gmailCompose} target="_blank" rel="noreferrer" className="talk-btn talk-btn-brand">
                <Mail size={18} /> Gmail <ArrowUpRight size={16} className="ml-auto" />
              </a>
              <a href={mailto} className="talk-btn">
                <Mail size={18} /> mail app <ArrowUpRight size={16} className="ml-auto" />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="talk-btn">
                <Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} className="ml-auto" />
              </a>
              <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="talk-btn">
                <FileText size={18} /> résumé (PDF) <ArrowUpRight size={16} className="ml-auto" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
