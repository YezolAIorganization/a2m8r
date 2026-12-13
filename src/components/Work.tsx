"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Reveal from "@/components/Reveal";
import { BLUEPRINT_EVENT } from "@/components/BlueprintConfigurator";

type Category = "All" | "Automation" | "Development" | "Hybrid";

type CaseStudy = {
  id: string;
  code: string;
  category: Exclude<Category, "All">;
  sector: string;
  title: string;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  stack: string[];
  deviceType: "browser" | "mobile";
  beforeState: {
    badge: string;
    headline: string;
    bottlenecks: string[];
    metric: string;
  };
  afterState: {
    badge: string;
    headline: string;
    pipeline: { step: string; detail: string; status: string }[];
    metric: string;
  };
  blueprintScope: string;
  blueprintBrief: string;
};

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-01",
    code: "DEPLOY // 01",
    category: "Automation",
    sector: "B2B Logistics & Dispatch",
    title: "Multi-Channel Order & WhatsApp Dispatch Engine",
    summary:
      "Replaced manual copy-pasting from WhatsApp voice notes and PDFs into an automated intake pipeline that parses orders, validates stock, and notifies drivers in real time.",
    impactMetric: "26 hrs/wk",
    impactLabel: "Manual entry eliminated",
    stack: ["WhatsApp Cloud API", "n8n", "OpenAI", "PostgreSQL"],
    deviceType: "mobile",
    beforeState: {
      badge: "BEFORE // MANUAL CHAOS",
      headline: "140+ daily WhatsApp messages typed by hand",
      bottlenecks: [
        "3.5 hrs/day transcribing chat orders into spreadsheets",
        "18% dispatch errors from missed SKU & address edits",
        "45-minute average customer confirmation delay",
      ],
      metric: "45m avg response",
    },
    afterState: {
      badge: "AFTER // a2m8r AUTONOMOUS",
      headline: "Zero-touch intake → validation → driver dispatch",
      pipeline: [
        {
          step: "01. WhatsApp Webhook",
          detail: "Captures text, PDFs & voice notes",
          status: "120ms",
        },
        {
          step: "02. AI Structured Parser",
          detail: "Extracts SKUs, qty & geo-coordinates",
          status: "99.4% acc",
        },
        {
          step: "03. ERP + Driver Ping",
          detail: "Books order & sends live tracking link",
          status: "Auto-sent",
        },
      ],
      metric: "< 8s end-to-end",
    },
    blueprintScope: "Workflow Automation",
    blueprintBrief:
      "Reference Case 01 (WhatsApp & Order Dispatch Automation):\n• Goal: Automate incoming order parsing from WhatsApp/email into our database and trigger instant customer & team notifications.",
  },
  {
    id: "case-02",
    code: "DEPLOY // 02",
    category: "Development",
    sector: "Global Study-Abroad & Advisory",
    title: "Custom Client Portal & Document Verification Platform",
    summary:
      "Engineered a role-based web application where applicants upload credentials, track milestones, and receive automated status updates without back-and-forth email threads.",
    impactMetric: "3.4×",
    impactLabel: "Faster onboarding velocity",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    deviceType: "browser",
    beforeState: {
      badge: "BEFORE // EMAIL BOTTLENECK",
      headline: "Scattered attachments across 400+ email threads",
      bottlenecks: [
        "Advisors spent 12+ hrs/week chasing missing PDFs",
        "Zero real-time visibility for applicants on review stage",
        "Duplicate manual data entry across 3 internal trackers",
      ],
      metric: "9 days onboarding",
    },
    afterState: {
      badge: "AFTER // a2m8r WEB APP",
      headline: "Unified client portal + live advisor command center",
      pipeline: [
        {
          step: "01. Smart Intake Vault",
          detail: "Checklist with instant file validation",
          status: "Role-based",
        },
        {
          step: "02. Live Stage Tracker",
          detail: "Real-time milestone & advisor notes",
          status: "Synced",
        },
        {
          step: "03. Auto-Reminders",
          detail: "Triggered alerts for pending documents",
          status: "24/7 Active",
        },
      ],
      metric: "2.5 days onboarding",
    },
    blueprintScope: "Website / Web App",
    blueprintBrief:
      "Reference Case 02 (Custom Client Portal & Ops Dashboard):\n• Goal: Build a role-based web portal for client onboarding, document tracking, and automated status updates.",
  },
  {
    id: "case-03",
    code: "DEPLOY // 03",
    category: "Hybrid",
    sector: "High-Ticket Service Agency",
    title: "AI Lead Qualification Agent + Custom Billing Hub",
    summary:
      "Combined a custom internal revenue dashboard with an AI triage agent that qualifies inbound leads, books discovery calls, and auto-generates Stripe payment links.",
    impactMetric: "+41%",
    impactLabel: "Lead-to-call conversion lift",
    stack: ["Next.js", "OpenAI Agents", "Stripe API", "Make"],
    deviceType: "browser",
    beforeState: {
      badge: "BEFORE // LEAKY FUNNEL",
      headline: "Leads went cold waiting for manual quotes",
      bottlenecks: [
        "6+ hour delay replying to off-hours inquiries",
        "Manual proposal & invoice creation per prospect",
        "No unified view of pipeline conversion or MRR",
      ],
      metric: "6h+ reply lag",
    },
    afterState: {
      badge: "AFTER // a2m8r HYBRID STACK",
      headline: "Instant AI qualification + 1-click Stripe checkout",
      pipeline: [
        {
          step: "01. AI Triage & Scope",
          detail: "Qualifies budget, timeline & tech fit",
          status: "Instant",
        },
        {
          step: "02. Calendar & Quote",
          detail: "Books call & generates scoped brief",
          status: "Automated",
        },
        {
          step: "03. Billing Dashboard",
          detail: "Live Stripe milestones & client handoff",
          status: "100% Owned",
        },
      ],
      metric: "19s first reply",
    },
    blueprintScope: "Automation + Custom Build",
    blueprintBrief:
      "Reference Case 03 (Hybrid AI Agent + Custom Dashboard):\n• Goal: Combine an AI lead qualification workflow with a custom internal dashboard and automated billing.",
  },
];

function InteractiveDeviceFrame({
  study,
  mode,
  onToggleMode,
}: {
  study: CaseStudy;
  mode: "before" | "after";
  onToggleMode: (next: "before" | "after") => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 26 });
  const sy = useSpring(my, { stiffness: 200, damping: 26 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || e.pointerType !== "mouse" || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div style={{ perspective: 1000 }} className="w-full">
      <motion.div
        ref={frameRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="overflow-hidden rounded-2xl border border-line bg-bg/95 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
      >
        {/* Top Window Chrome + Interactive Before/After Switch */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 bg-surface/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 font-mono text-[10px] text-muted">
              {study.deviceType === "mobile"
                ? "whatsapp-engine.sys"
                : "portal.a2m8r.app"}
            </span>
          </div>

          {/* Segmented Before / After Control */}
          <div
            role="group"
            aria-label="Compare before and after system state"
            className="inline-flex rounded-lg border border-line bg-bg p-0.5 font-mono text-[10px]"
          >
            <button
              type="button"
              onClick={() => onToggleMode("before")}
              className={`rounded-md px-2.5 py-1 transition ${
                mode === "before"
                  ? "bg-amber-500/20 text-amber-300 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.45)]"
                  : "text-muted hover:text-text"
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => onToggleMode("after")}
              className={`rounded-md px-2.5 py-1 transition ${
                mode === "after"
                  ? "bg-accent/20 text-accent shadow-[inset_0_0_0_1px_rgba(19,216,248,0.5)]"
                  : "text-muted hover:text-text"
              }`}
            >
              After (a2m8r)
            </button>
          </div>
        </div>

        {/* Dynamic Screen Viewport */}
        <div className="min-h-[225px] p-4">
          <AnimatePresence mode="wait">
            {mode === "before" ? (
              <motion.div
                key="before"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                    {study.beforeState.badge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-rose-400">
                    {study.beforeState.metric}
                  </span>
                </div>

                <p className="font-head text-sm font-semibold text-text/90">
                  {study.beforeState.headline}
                </p>

                <ul className="space-y-2 pt-1">
                  {study.beforeState.bottlenecks.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-lg border border-rose-500/20 bg-rose-500/5 px-3 py-2 text-xs text-muted"
                    >
                      <span className="mt-0.5 font-mono text-[10px] text-rose-400">
                        ✕
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <motion.div
                key="after"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                    {study.afterState.badge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-emerald-400">
                    {study.afterState.metric}
                  </span>
                </div>

                <p className="font-head text-sm font-semibold text-text">
                  {study.afterState.headline}
                </p>

                <div className="space-y-2 pt-1">
                  {study.afterState.pipeline.map((node) => (
                    <div
                      key={node.step}
                      className="flex items-center justify-between gap-2 rounded-lg border border-accent/25 bg-surface/80 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-semibold text-accent">
                          {node.step}
                        </p>
                        <p className="truncate text-[11px] text-muted">
                          {node.detail}
                        </p>
                      </div>
                      <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                        {node.status}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [modes, setModes] = useState<Record<string, "before" | "after">>({
    "case-01": "after",
    "case-02": "after",
    "case-03": "after",
  });

  const visibleStudies =
    selectedCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === selectedCategory);

  function handleScopeSimilar(study: CaseStudy) {
    window.dispatchEvent(
      new CustomEvent(BLUEPRINT_EVENT, {
        detail: {
          scope: study.blueprintScope,
          brief: study.blueprintBrief,
        },
      })
    );
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                NDA-SAFE DEPLOYMENTS · 100+ PROJECTS DEALT
              </p>
              <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl">
                Systems we&apos;ve shipped into production.
              </h2>
              <p className="mt-3 text-base text-muted">
                Client identities stay under NDA, so we anonymized the architecture.
                Toggle <span className="text-text">Before</span> and{" "}
                <span className="text-accent">After (a2m8r)</span> inside each
                screen to inspect the transformation.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {(["All", "Automation", "Development", "Hybrid"] as Category[]).map(
                (cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                        active
                          ? "border-accent bg-accent/15 text-accent"
                          : "border-line bg-surface/70 text-muted hover:border-line hover:text-text"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                }
              )}
            </div>
          </Reveal>
        </div>

        {/* Case Study Cards */}
        <div className="mt-12 space-y-8">
          {visibleStudies.map((study, idx) => {
            const currentMode = modes[study.id] ?? "after";
            return (
              <Reveal key={study.id} delay={idx * 0.08}>
                <article className="glow-border rounded-3xl border border-line/90 bg-surface/65 p-6 backdrop-blur-md md:p-8">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    {/* Left: Architecture Summary & Impact */}
                    <div className="min-w-0 space-y-5 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                        <span className="text-accent">{study.code}</span>
                        <span className="text-line">•</span>
                        <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-muted">
                          {study.category}
                        </span>
                        <span className="text-muted">{study.sector}</span>
                      </div>

                      <h3 className="font-head text-2xl font-bold text-text">
                        {study.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted sm:text-base">
                        {study.summary}
                      </p>

                      {/* Impact Callout */}
                      <div className="inline-flex items-baseline gap-3 rounded-2xl border border-accent/25 bg-bg/80 px-4 py-3">
                        <span className="font-head text-2xl font-bold text-accent">
                          {study.impactMetric}
                        </span>
                        <span className="font-mono text-xs text-muted">
                          {study.impactLabel}
                        </span>
                      </div>

                      {/* Stack Tags */}
                      <div className="flex flex-wrap gap-2">
                        {study.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line/80 bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleScopeSimilar(study)}
                          className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent transition hover:brightness-125"
                        >
                          <span>Scope a similar system</span>
                          <span>→</span>
                        </button>
                      </div>
                    </div>

                    {/* Right: Interactive 3D Before/After Device Screen */}
                    <div className="min-w-0 lg:col-span-6">
                      <InteractiveDeviceFrame
                        study={study}
                        mode={currentMode}
                        onToggleMode={(next) =>
                          setModes((prev) => ({ ...prev, [study.id]: next }))
                        }
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}