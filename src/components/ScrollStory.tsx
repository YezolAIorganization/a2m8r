"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "motion/react";
import { useState } from "react";

const CHAPTERS = [
  {
    num: "01",
    tag: "PHASE 01 // THE FRICTION",
    title: "Manual glue slows down good teams.",
    body: "Leads sit in inboxes, spreadsheets drift out of sync, and talented operators spend hours copying data between disconnected tools.",
    accent: "amber",
  },
  {
    num: "02",
    tag: "PHASE 02 // THE WIRING",
    title: "We unify custom code + AI workflows.",
    body: "Instead of duct-taping fragile plugins, we engineer clean webhooks, AI decision layers, and custom web/mobile interfaces as one cohesive system.",
    accent: "cyan",
  },
  {
    num: "03",
    tag: "PHASE 03 // AUTONOMOUS SCALE",
    title: "100% owned. Running 24/7.",
    body: "Every workflow and line of code lives in your infrastructure—executing tasks in milliseconds while your team focuses on growth.",
    accent: "emerald",
  },
];

export default function ScrollStory() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.34) setActiveChapter(0);
    else if (latest < 0.68) setActiveChapter(1);
    else setActiveChapter(2);
  });

  // Chapter 1 opacity & Y (0 -> 0.34)
  const ch1Opacity = useTransform(smoothProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const ch1Y = useTransform(smoothProgress, [0, 0.34], [0, -28]);

  // Chapter 2 opacity & Y (0.28 -> 0.68)
  const ch2Opacity = useTransform(
    smoothProgress,
    [0.26, 0.36, 0.58, 0.68],
    [0, 1, 1, 0]
  );
  const ch2Y = useTransform(smoothProgress, [0.26, 0.36, 0.68], [28, 0, -28]);

  // Chapter 3 opacity & Y (0.62 -> 1.0)
  const ch3Opacity = useTransform(smoothProgress, [0.6, 0.72, 1], [0, 1, 1]);
  const ch3Y = useTransform(smoothProgress, [0.6, 0.72], [28, 0]);

  // Visual Stage Transformations driven by scroll
  const lineDraw = useTransform(smoothProgress, [0.15, 0.62], [0, 1]);
  const coreScale = useTransform(smoothProgress, [0.2, 0.55, 0.85], [0.86, 1.05, 1]);
  const coreRotate = useTransform(smoothProgress, [0, 1], [-8, 8]);
  const leftNodeX = useTransform(smoothProgress, [0, 0.45, 0.8], [-18, 0, 0]);
  const rightNodeX = useTransform(smoothProgress, [0, 0.45, 0.8], [18, 0, 0]);
  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      aria-label="How a2m8r transforms manual operations"
      className="relative h-[260vh] w-full overflow-x-clip"
    >
      {/* Pinned Viewport Stage */}
      <div className="sticky top-0 flex h-screen min-h-[600px] w-full items-center overflow-hidden border-y border-line/60 bg-bg/95 backdrop-blur-sm">
        {/* Subtle radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_50%,rgba(19,216,248,0.11),transparent_58%)]"
        />

        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Scrubbed Progress Rail + Chapter Copy */}
          <div className="flex items-start gap-4 sm:gap-6 lg:col-span-6">
            {/* Vertical Scroll Progress Track */}
            <div className="mt-1 flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] text-accent">
                0{activeChapter + 1}
              </span>
              <div className="relative h-36 w-1 overflow-hidden rounded-full bg-line sm:h-44">
                <motion.div
                  style={{ height: progressHeight }}
                  className="w-full rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]"
                />
              </div>
              <span className="font-mono text-[10px] text-muted">03</span>
            </div>

            {/* Stacked Cross-Fading Chapter Narratives */}
            <div className="relative min-h-[210px] flex-1 sm:min-h-[230px]">
              {/* Chapter 1 */}
              <motion.div
                style={{ opacity: ch1Opacity, y: ch1Y }}
                className={`absolute inset-0 flex flex-col justify-center ${
                  activeChapter === 0 ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <span className="font-mono text-xs tracking-widest text-amber-300">
                  {CHAPTERS[0].tag}
                </span>
                <h2 className="mt-3 font-head text-2xl font-bold tracking-tight text-text sm:text-4xl">
                  {CHAPTERS[0].title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {CHAPTERS[0].body}
                </p>
              </motion.div>

              {/* Chapter 2 */}
              <motion.div
                style={{ opacity: ch2Opacity, y: ch2Y }}
                className={`absolute inset-0 flex flex-col justify-center ${
                  activeChapter === 1 ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <span className="font-mono text-xs tracking-widest text-accent">
                  {CHAPTERS[1].tag}
                </span>
                <h2 className="mt-3 font-head text-2xl font-bold tracking-tight text-text sm:text-4xl">
                  {CHAPTERS[1].title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {CHAPTERS[1].body}
                </p>
              </motion.div>

              {/* Chapter 3 */}
              <motion.div
                style={{ opacity: ch3Opacity, y: ch3Y }}
                className={`absolute inset-0 flex flex-col justify-center ${
                  activeChapter === 2 ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <span className="font-mono text-xs tracking-widest text-emerald-300">
                  {CHAPTERS[2].tag}
                </span>
                <h2 className="mt-3 font-head text-2xl font-bold tracking-tight text-text sm:text-4xl">
                  {CHAPTERS[2].title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {CHAPTERS[2].body}
                </p>
                <div className="mt-5">
                  <a
                    href="#simulator"
                    className="inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-accent/15 px-4 py-2 font-head text-xs font-semibold text-accent transition hover:bg-accent hover:text-accent-ink sm:text-sm"
                  >
                    Test It in the Live Architect ↓
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Scroll-Driven System Architecture Stage */}
          <div className="lg:col-span-6">
            <motion.div
              style={{ scale: coreScale, rotate: coreRotate }}
              className="glow-border relative mx-auto max-w-lg rounded-2xl border border-line bg-surface/85 p-5 shadow-[0_0_60px_-20px_rgba(19,216,248,0.28)] backdrop-blur-md sm:p-7"
            >
              {/* Top Telemetry Bar */}
              <div className="flex items-center justify-between border-b border-line/80 pb-3 font-mono text-[11px]">
                <span className="text-muted">SYSTEM TOPOLOGY</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                    activeChapter === 0
                      ? "border border-amber-500/35 bg-amber-500/10 text-amber-300"
                      : activeChapter === 1
                      ? "border border-accent/40 bg-accent/10 text-accent"
                      : "border border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                  }`}
                >
                  {activeChapter === 0
                    ? "SILOED TOOLS"
                    : activeChapter === 1
                    ? "WIRING PIPELINE..."
                    : "PRODUCTION READY"}
                </span>
              </div>

              {/* 3-Tier Visual Diagram Driven by Scroll */}
              <div className="relative mt-6 space-y-5">
                {/* Input Layer */}
                <motion.div
                  style={{ x: leftNodeX }}
                  className="grid grid-cols-3 gap-2.5"
                >
                  {["Inbound Leads", "Forms & Chat", "Store & APIs"].map(
                    (item) => (
                      <div
                        key={item}
                        className={`rounded-xl border p-2.5 text-center font-mono text-[11px] transition-colors ${
                          activeChapter === 0
                            ? "border-amber-500/35 bg-amber-500/5 text-amber-200/90"
                            : "border-line bg-bg/90 text-text/85"
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </motion.div>

                {/* Scroll-Animated SVG Connector Lines */}
                <div className="flex justify-center">
                  <svg
                    viewBox="0 0 260 44"
                    className="h-10 w-64 overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d="M40 2 L130 42 M130 2 L130 42 M220 2 L130 42"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <motion.path
                      d="M40 2 L130 42 M130 2 L130 42 M220 2 L130 42"
                      stroke="#13d8f8"
                      strokeWidth="2"
                      fill="none"
                      style={{ pathLength: lineDraw }}
                    />
                  </svg>
                </div>

                {/* Central a2m8r Engine Core */}
                <div
                  className={`rounded-xl border p-4 text-center transition-all duration-300 ${
                    activeChapter === 0
                      ? "border-dashed border-line bg-bg/50 opacity-55"
                      : "border-accent/60 bg-accent/10 shadow-[0_0_32px_-10px_rgba(19,216,248,0.45)]"
                  }`}
                >
                  <p className="font-mono text-[10px] tracking-widest text-accent">
                    A2M8R CORE ENGINE
                  </p>
                  <p className="mt-1 font-head text-base font-bold text-text sm:text-lg">
                    AI Triage · Webhooks · Custom App Logic
                  </p>
                </div>

                {/* Scroll-Animated SVG Connector Lines Down */}
                <div className="flex justify-center">
                  <svg
                    viewBox="0 0 260 44"
                    className="h-10 w-64 overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d="M130 2 L55 42 M130 2 L205 42"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <motion.path
                      d="M130 2 L55 42 M130 2 L205 42"
                      stroke="#13d8f8"
                      strokeWidth="2"
                      fill="none"
                      style={{ pathLength: lineDraw }}
                    />
                  </svg>
                </div>

                {/* Output Layer */}
                <motion.div
                  style={{ x: rightNodeX }}
                  className="grid grid-cols-2 gap-3"
                >
                  <div
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      activeChapter === 2
                        ? "border-emerald-400/45 bg-emerald-500/10 text-emerald-200"
                        : "border-line bg-bg/90 text-muted"
                    }`}
                  >
                    <p className="font-mono text-[10px]">AUTOMATED OPS</p>
                    <p className="mt-0.5 font-head text-xs font-semibold text-text sm:text-sm">
                      Instant CRM & Alerts
                    </p>
                  </div>
                  <div
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      activeChapter === 2
                        ? "border-emerald-400/45 bg-emerald-500/10 text-emerald-200"
                        : "border-line bg-bg/90 text-muted"
                    }`}
                  >
                    <p className="font-mono text-[10px]">OWNED SOFTWARE</p>
                    <p className="mt-0.5 font-head text-xs font-semibold text-text sm:text-sm">
                      Live Portal & Store
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}