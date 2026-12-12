"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import A2m8rLogoMark from "@/components/A2m8rLogoMark";

type NavItem = {
  id: string;
  code: string;
  label: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: "services", code: "01", label: "Services" },
  { id: "simulator", code: "02", label: "Simulator" },
  { id: "process", code: "03", label: "How it works" },
  { id: "work", code: "04", label: "Work" },
  { id: "faq", code: "05", label: "FAQ" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 300) {
          setActiveId("");
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const activeItem = NAV_ITEMS.find((item) => item.id === activeId);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        {/* Brand Logo Mark + Wordmark + Live Telemetry Pill */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            onClick={() => {
              setActiveId("");
              setMobileMenuOpen(false);
            }}
            className="group inline-flex items-center gap-2.5 font-head text-lg font-bold tracking-tight text-text"
          >
            <A2m8rLogoMark size={34} />
            <span className="tracking-wide">a2m8r</span>
          </a>

          {/* Live Active Section Telemetry Badge (decorative) */}
          <span
            aria-hidden="true"
            className="hidden items-center gap-1.5 rounded-full border border-line bg-surface/90 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-muted xl:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
            {activeId === "contact"
              ? "06 // AUDIT"
              : activeItem
              ? `${activeItem.code} // ${activeItem.label.toUpperCase()}`
              : "00 // OVERVIEW"}
          </span>
        </div>

        {/* Desktop Nav Links with Animated Active Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-accent"
                    : "text-muted hover:text-text"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-accent/35 bg-accent/10"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="rounded-xl bg-accent px-4 py-2 font-head text-xs font-bold text-accent-ink shadow-[0_0_24px_-6px_rgba(19,216,248,0.65)] transition hover:brightness-110 sm:text-sm"
          >
            Get a free audit
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface/80 font-mono text-xs text-text transition hover:border-accent/50 md:hidden"
          >
            <span aria-hidden="true">{mobileMenuOpen ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line/80 bg-bg/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-mono text-xs transition ${
                      isActive
                        ? "border border-accent/40 bg-accent/10 text-accent"
                        : "text-muted hover:bg-surface/60 hover:text-text"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] opacity-70">{item.code}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {/* 2px GPU-Accelerated Scroll Progress Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
        className="h-0.5 w-full origin-left bg-linear-to-r from-accent/40 via-accent to-cyan-200 shadow-[0_0_12px_var(--color-accent)]"
      />
    </header>
  );
}