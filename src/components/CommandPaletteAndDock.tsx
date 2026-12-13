"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { BLUEPRINT_EVENT } from "@/components/BlueprintConfigurator";

type CommandItem = {
  id: string;
  group: "Navigation" | "Architecture Presets" | "Direct Contact";
  title: string;
  subtitle: string;
  shortcut?: string;
  keywords: string;
  action: () => void;
};

const CONTACT_EMAIL = "teama2m8r.hello@gmail.com";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=923715879074&text=Hi%20a2m8r%2C%20I%27d%20like%20to%20discuss%20an%20automation%20or%20build.";

export default function CommandPaletteAndDock() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [showDock, setShowDock] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowDock(latest > 420);
  });

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const triggerToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      closePalette();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [closePalette]
  );

  const injectPreset = useCallback(
    (scope: string, brief: string) => {
      closePalette();
      window.dispatchEvent(
        new CustomEvent(BLUEPRINT_EVENT, {
          detail: { scope, brief },
        })
      );
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      triggerToast("Blueprint loaded into audit form");
    },
    [closePalette, triggerToast]
  );

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-simulator",
        group: "Navigation",
        title: "Open Interactive Architecture Lab",
        subtitle: "Simulate trigger → engine → output pipelines live",
        shortcut: "LAB",
        keywords: "simulator lab blueprint workflow test demo",
        action: () => scrollToSection("simulator"),
      },
      {
        id: "nav-services",
        group: "Navigation",
        title: "Explore Services & Blueprints",
        subtitle: "Workflow automation, AI agents, web & mobile builds",
        shortcut: "01",
        keywords: "services automation ai agents web mobile development",
        action: () => scrollToSection("services"),
      },
      {
        id: "nav-process",
        group: "Navigation",
        title: "View Engineering Process",
        subtitle: "Audit, architecture, build, and clean handoff",
        shortcut: "02",
        keywords: "process how it works timeline audit handoff",
        action: () => scrollToSection("process"),
      },
      {
        id: "nav-work",
        group: "Navigation",
        title: "Inspect NDA-Safe Case Studies",
        subtitle: "Anonymous builds across automation, dev & hybrid systems",
        shortcut: "03",
        keywords: "work portfolio case studies nda projects",
        action: () => scrollToSection("work"),
      },
      {
        id: "nav-faq",
        group: "Navigation",
        title: "Read FAQ & Ownership Terms",
        subtitle: "Code ownership, NDAs, free audit, and post-launch support",
        shortcut: "04",
        keywords: "faq questions ownership nda pricing support",
        action: () => scrollToSection("faq"),
      },
      {
        id: "preset-lead",
        group: "Architecture Presets",
        title: "Start Brief: Automated Lead Intake & CRM Routing",
        subtitle: "Pre-fill audit form with webhook + AI triage blueprint",
        shortcut: "AUTO",
        keywords: "preset lead intake crm webhook whatsapp triage",
        action: () =>
          injectPreset(
            "Workflow Automation",
            "Blueprint Selected: Automated Lead Intake & CRM Routing\n• Current friction: Inquiries arrive across multiple channels and require manual entry/follow-up.\n• Target pipeline: Unified webhook ingestion → AI qualification → instant CRM record & owner notification."
          ),
      },
      {
        id: "preset-portal",
        group: "Architecture Presets",
        title: "Start Brief: Custom Client Portal & Ops Dashboard",
        subtitle: "Pre-fill audit form with role-based web app blueprint",
        shortcut: "DEV",
        keywords: "preset client portal dashboard web app nextjs",
        action: () =>
          injectPreset(
            "Website / Web App",
            "Blueprint Selected: Custom Client Portal & Internal Operations Dashboard\n• Current friction: Client onboarding, files, and status updates are scattered across email threads.\n• Target system: Role-based client portal synced with a live internal dashboard and automated status alerts."
          ),
      },
      {
        id: "contact-whatsapp",
        group: "Direct Contact",
        title: "Chat on WhatsApp (+92 371 5879074)",
        subtitle: "Direct message with the a2m8r engineering team",
        shortcut: "WA ↗",
        keywords: "whatsapp chat message phone direct call",
        action: () => {
          closePalette();
          window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "contact-copy-email",
        group: "Direct Contact",
        title: `Copy Email (${CONTACT_EMAIL})`,
        subtitle: "Copy studio email address to clipboard",
        shortcut: "COPY",
        keywords: "copy email gmail contact address",
        action: () => {
          navigator.clipboard?.writeText(CONTACT_EMAIL);
          closePalette();
          triggerToast(`Copied ${CONTACT_EMAIL}`);
        },
      },
      {
        id: "contact-form",
        group: "Direct Contact",
        title: "Request Free Audit & Blueprint",
        subtitle: "Jump directly to the project intake form",
        shortcut: "AUDIT",
        keywords: "audit free call form contact start project",
        action: () => scrollToSection("contact"),
      },
    ],
    [closePalette, injectPreset, scrollToSection, triggerToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Global Ctrl+K / Cmd+K + Escape listener
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) {
            setQuery("");
            setActiveIndex(0);
            return false;
          }
          setQuery("");
          setActiveIndex(0);
          return true;
        });
      } else if (e.key === "Escape") {
        closePalette();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePalette]);

  // Focus input when opened (skip on touch screens so the keyboard stays closed)
  useEffect(() => {
    if (!open) return;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(timer);
  }, [open]);

  function handlePaletteKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.action();
    }
  }

  return (
    <>
      {/* Floating Quick-Action Dock (Appears smoothly after scrolling past Hero) */}
      <AnimatePresence>
        {showDock && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6"
          >
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open quick command palette"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-2.5 font-mono text-xs text-text shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
              <span>Quick Actions</span>
              <kbd className="hidden rounded border border-line bg-bg px-1.5 py-0.5 text-[10px] text-muted sm:inline-block">
                Ctrl K
              </kbd>
            </button>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with a2m8r on WhatsApp"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-bg/95 px-3.5 py-2.5 font-mono text-xs font-medium text-emerald-300 shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-emerald-400 hover:bg-emerald-500/15"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">Chat</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Toast Confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-18 left-1/2 z-50 -translate-x-1/2 rounded-full border border-accent/50 bg-surface/95 px-4 py-2 font-mono text-xs text-accent shadow-[0_0_24px_rgba(19,216,248,0.3)] backdrop-blur-md"
          >
            ✓ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="a2m8r Command Palette"
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closePalette}
              className="fixed inset-0 bg-bg/80 backdrop-blur-sm"
            />

            {/* Palette Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-accent/40 bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_-12px_rgba(19,216,248,0.28)]"
            >
              {/* Search Input Bar */}
              <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                <span className="font-mono text-xs text-accent">›_</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handlePaletteKeyDown}
                  placeholder="Jump to section, load a blueprint, or contact..."
                  className="w-full bg-transparent text-sm text-text placeholder:text-muted/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closePalette}
                  className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[10px] text-muted hover:text-text"
                >
                  <span className="hidden sm:inline">ESC</span>
                  <span className="sm:hidden">Close</span>
                </button>
              </div>

              {/* Command List */}
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="py-8 text-center font-mono text-xs text-muted">
                    No matching commands for &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {filtered.map((item, idx) => {
                      const isSelected = idx === activeIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={item.action}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "bg-accent/15 text-text"
                                : "text-muted hover:bg-bg/60 hover:text-text"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] uppercase tracking-wider text-accent/80">
                                  {item.group}
                                </span>
                              </div>
                              <p className="truncate font-head text-sm font-semibold text-text">
                                {item.title}
                              </p>
                              <p className="truncate text-xs text-muted">
                                {item.subtitle}
                              </p>
                            </div>

                            {item.shortcut && (
                              <span
                                className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                                  isSelected
                                    ? "border-accent/50 bg-accent/15 text-accent"
                                    : "border-line bg-bg text-muted"
                                }`}
                              >
                                {item.shortcut}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Footer Hint */}
              <div className="flex items-center justify-between border-t border-line/80 bg-bg/70 px-4 py-2 font-mono text-[10px] text-muted">
                <span className="hidden sm:inline">↑↓ Navigate · ↵ Select</span>
                <span className="sm:hidden">Tap an option</span>
                <span>a2m8r command launcher</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}