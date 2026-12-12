"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "motion/react";

type Step = {
  number: string;
  phase: string;
  title: string;
  description: string;
  outputLabel: string;
  outputSummary: string;
  bullets: string[];
};

const STEPS: Step[] = [
  {
    number: "01",
    phase: "AUDIT & BLUEPRINT",
    title: "Send us what slows you down",
    description:
      "Share your current workflow on a quick call or message. We map where manual tasks, disconnected tools, or missing software are costing you time.",
    outputLabel: "DELIVERABLE // FREE AUDIT MAP",
    outputSummary:
      "Clear architecture plan & fixed scope before a single line of code is written.",
    bullets: [
      "Identify high-leverage automation & build opportunities",
      "Define exact tool stack, integrations, and milestones",
      "Zero fluff—you keep the blueprint either way",
    ],
  },
  {
    number: "02",
    phase: "BUILD & WIRE",
    title: "We engineer and connect the system",
    description:
      "We build your custom workflows, AI agents, or web/mobile product in focused sprints—testing every edge case against your real business rules.",
    outputLabel: "DELIVERABLE // STAGING & LIVE PREVIEWS",
    outputSummary:
      "Interactive progress check-ins so you see the system working as it comes together.",
    bullets: [
      "Error-handled automations with fallback alerts",
      "Fast, mobile-ready interfaces wired to your data",
      "End-to-end testing before going live",
    ],
  },
  {
    number: "03",
    phase: "LAUNCH & HANDOFF",
    title: "Go live with full ownership",
    description:
      "We deploy everything into your environment, walk your team through how it runs, and hand over full documentation and source access.",
    outputLabel: "DELIVERABLE // AUTONOMOUS SYSTEM",
    outputSummary:
      "Your workflows run on their own while you stay in complete control.",
    bullets: [
      "100% ownership of your code, workflows, and accounts",
      "Clear walkthrough & loom/doc handoff for your team",
      "Optional ongoing support as your business scales",
    ],
  },
];

function PhaseVisualizer({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="glow-border relative overflow-hidden rounded-2xl border border-line bg-surface/80 p-6 shadow-[0_0_50px_-15px_rgba(19,216,248,0.2)] backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(19,216,248,0.12),transparent_65%)]"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-line/70 pb-3.5 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
          <span className="text-text/90">
            {`stage_0${activeIndex + 1} // ${STEPS[activeIndex].phase}`}
          </span>
        </div>
        <span className="text-[11px] text-accent">
          {activeIndex + 1} / {STEPS.length}
        </span>
      </div>

      <div className="relative z-10 mt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-xl border border-line bg-bg/90 p-4">
              <svg
                viewBox="0 0 360 130"
                className="h-32 w-full overflow-visible"
                aria-hidden="true"
              >
                {activeIndex === 0 && (
                  <>
                    <rect
                      x="18"
                      y="16"
                      width="84"
                      height="24"
                      rx="6"
                      fill="#11151C"
                      stroke="#1E2430"
                    />
                    <text
                      x="60"
                      y="31"
                      textAnchor="middle"
                      fill="#8B93A1"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      MANUAL WORK
                    </text>

                    <rect
                      x="18"
                      y="53"
                      width="84"
                      height="24"
                      rx="6"
                      fill="#11151C"
                      stroke="#1E2430"
                    />
                    <text
                      x="60"
                      y="68"
                      textAnchor="middle"
                      fill="#8B93A1"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      SILOED TOOLS
                    </text>

                    <rect
                      x="18"
                      y="90"
                      width="84"
                      height="24"
                      rx="6"
                      fill="#11151C"
                      stroke="#1E2430"
                    />
                    <text
                      x="60"
                      y="105"
                      textAnchor="middle"
                      fill="#8B93A1"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      SLOW HANDOFFS
                    </text>

                    <path
                      d="M 102 28 C 150 28, 160 65, 205 65"
                      stroke="#1E2430"
                      strokeWidth="1.8"
                      fill="none"
                    />
                    <path
                      d="M 102 65 L 205 65"
                      stroke="#1E2430"
                      strokeWidth="1.8"
                      fill="none"
                    />
                    <path
                      d="M 102 102 C 150 102, 160 65, 205 65"
                      stroke="#1E2430"
                      strokeWidth="1.8"
                      fill="none"
                    />

                    <motion.circle
                      r="3.5"
                      fill="#13D8F8"
                      animate={{ cx: [102, 205], cy: [28, 65] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.circle
                      r="3.5"
                      fill="#13D8F8"
                      animate={{ cx: [102, 205], cy: [102, 65] }}
                      transition={{
                        duration: 1.6,
                        delay: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <rect
                      x="205"
                      y="32"
                      width="136"
                      height="66"
                      rx="10"
                      fill="#11151C"
                      stroke="#13D8F8"
                      strokeWidth="1.4"
                    />
                    <text
                      x="273"
                      y="60"
                      textAnchor="middle"
                      fill="#13D8F8"
                      fontSize="9.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      SYSTEM BLUEPRINT
                    </text>
                    <text
                      x="273"
                      y="77"
                      textAnchor="middle"
                      fill="#F5F7FA"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      SCOPE + ARCHITECTURE
                    </text>
                  </>
                )}

                {activeIndex === 1 && (
                  <>
                    <rect
                      x="22"
                      y="24"
                      width="90"
                      height="82"
                      rx="9"
                      fill="#11151C"
                      stroke="#13D8F8"
                      strokeWidth="1.3"
                    />
                    <text
                      x="67"
                      y="58"
                      textAnchor="middle"
                      fill="#13D8F8"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      WORKFLOWS
                    </text>
                    <text
                      x="67"
                      y="74"
                      textAnchor="middle"
                      fill="#8B93A1"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      n8n · AI · API
                    </text>

                    <rect
                      x="135"
                      y="24"
                      width="90"
                      height="82"
                      rx="9"
                      fill="#11151C"
                      stroke="#13D8F8"
                      strokeWidth="1.3"
                    />
                    <text
                      x="180"
                      y="58"
                      textAnchor="middle"
                      fill="#13D8F8"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      INTERFACE
                    </text>
                    <text
                      x="180"
                      y="74"
                      textAnchor="middle"
                      fill="#8B93A1"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      Web · App · UI
                    </text>

                    <rect
                      x="248"
                      y="24"
                      width="90"
                      height="82"
                      rx="9"
                      fill="#11151C"
                      stroke="#1E2430"
                    />
                    <text
                      x="293"
                      y="58"
                      textAnchor="middle"
                      fill="#F5F7FA"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      QA & TESTS
                    </text>
                    <text
                      x="293"
                      y="74"
                      textAnchor="middle"
                      fill="#8B93A1"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      Edge-case safe
                    </text>

                    <motion.line
                      x1="112"
                      y1="65"
                      x2="135"
                      y2="65"
                      stroke="#13D8F8"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      animate={{ strokeDashoffset: [12, 0] }}
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.line
                      x1="225"
                      y1="65"
                      x2="248"
                      y2="65"
                      stroke="#13D8F8"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      animate={{ strokeDashoffset: [12, 0] }}
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </>
                )}

                {activeIndex === 2 && (
                  <>
                    <rect
                      x="52"
                      y="26"
                      width="256"
                      height="78"
                      rx="12"
                      fill="#11151C"
                      stroke="#13D8F8"
                      strokeWidth="1.4"
                    />
                    <circle cx="84" cy="54" r="6" fill="#13D8F8" />
                    <text
                      x="102"
                      y="58"
                      fill="#F5F7FA"
                      fontSize="10.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {`PRODUCTION // RUNNING`}
                    </text>
                    <text
                      x="102"
                      y="78"
                      fill="#8B93A1"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      Full code & account ownership transferred
                    </text>
                    <motion.rect
                      x="76"
                      y="90"
                      height="4"
                      rx="2"
                      fill="#13D8F8"
                      animate={{ width: [40, 208, 40] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </>
                )}
              </svg>
            </div>

            <div className="mt-4 rounded-xl border border-accent/25 bg-accent/5 p-4">
              <p className="font-mono text-[11px] tracking-wider text-accent">
                {STEPS[activeIndex].outputLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-text/90">
                {STEPS[activeIndex].outputSummary}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.34) {
      setActiveIndex(0);
    } else if (latest < 0.72) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            How it works
          </p>
          <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            From bottleneck to autonomous system in three steps.
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            No bloated agency retainers or endless discovery decks—just a clear
            path from problem to working software.
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="relative pl-8 sm:pl-10 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-3 top-4 w-0.5 bg-line sm:left-4"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="absolute bottom-4 left-3 top-4 w-0.5 bg-accent shadow-[0_0_12px_var(--color-accent)] sm:left-4"
            />

            <div className="space-y-10 md:space-y-14">
              {STEPS.map((step, idx) => {
                const isActive = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative cursor-pointer rounded-2xl border p-6 transition-all sm:p-7 ${
                      isCurrent
                        ? "glow-border border-accent/55 bg-surface/90 shadow-[0_0_36px_-12px_rgba(19,216,248,0.28)]"
                        : "border-line bg-surface/50 hover:border-muted/50"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6.75 top-8 flex h-4 w-4 items-center justify-center rounded-full border transition-all sm:-left-7.75 ${
                        isActive
                          ? "border-accent bg-bg shadow-[0_0_14px_var(--color-accent)]"
                          : "border-line bg-bg"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isActive ? "bg-accent" : "bg-muted/40"
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium tracking-wider text-accent">
                        {`STEP ${step.number} // ${step.phase}`}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-accent">
                          ACTIVE STAGE
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-head text-xl font-bold text-text sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {step.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-line/70 pt-4 text-sm text-text/90">
                      {step.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <PhaseVisualizer activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}