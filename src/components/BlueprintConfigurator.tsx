"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Reveal from "@/components/Reveal";

export const BLUEPRINT_EVENT = "a2m8r:select-blueprint";

type BlueprintData = {
  title: string;
  scope: string;
  timeline: string;
  hoursSavedPerWeek: number;
  stack: string[];
  steps: {
    stage: string;
    title: string;
    detail: string;
    latency: string;
  }[];
  source?: "gemini-ai" | "architect-engine";
};

const QUICK_PROMPTS = [
  {
    label: "WhatsApp Lead & Order Intake",
    prompt:
      "We get 80+ customer messages and PDF orders on WhatsApp daily and manually type them into spreadsheets and notify our team.",
  },
  {
    label: "Client Onboarding & Portal",
    prompt:
      "Clients email documents back and forth and constantly ask for status updates—we need a custom client portal with automated reminders.",
  },
  {
    label: "AI Support + CRM Follow-Up",
    prompt:
      "Inbound leads wait hours for a quote and follow-up emails are sent manually by our sales reps.",
  },
];

const INITIAL_BLUEPRINT: BlueprintData = {
  title: "Autonomous WhatsApp & CRM Lead Triage Pipeline",
  scope: "Workflow Automation",
  timeline: "5–7 Days",
  hoursSavedPerWeek: 18,
  stack: ["WhatsApp Cloud API", "n8n", "AI Parser", "CRM / Google Sheets"],
  steps: [
    {
      stage: "01 // TRIGGER",
      title: "Unified Webhook Capture",
      detail: "Ingests incoming WhatsApp, web form, and email inquiries 24/7.",
      latency: "110ms",
    },
    {
      stage: "02 // AI ENGINE",
      title: "Intent & Budget Qualification",
      detail: "Extracts contact details, scores urgency, and drafts a tailored reply.",
      latency: "850ms",
    },
    {
      stage: "03 // EXECUTION",
      title: "CRM Sync + Instant Alert",
      detail: "Creates clean CRM deal, books calendar slot, and pings owner.",
      latency: "240ms",
    },
  ],
  source: "architect-engine",
};

export default function BlueprintConfigurator() {
  const [prompt, setPrompt] = useState(QUICK_PROMPTS[0].prompt);
  const [blueprint, setBlueprint] = useState<BlueprintData>(INITIAL_BLUEPRINT);
  const [loading, setLoading] = useState(false);

  // Interactive ROI Calculator Sliders
  const [hoursPerWeek, setHoursPerWeek] = useState(18);
  const [teamMembers, setTeamMembers] = useState(2);
  const [hourlyRate, setHourlyRate] = useState(25);

  const annualHoursSaved = Math.round(hoursPerWeek * teamMembers * 50 * 0.85);
  const annualSavingsUsd = annualHoursSaved * hourlyRate;

  async function generateBlueprint(customText?: string) {
    const queryText = (customText ?? prompt).trim();
    if (!queryText) return;

    setLoading(true);
    try {
      const res = await fetch("/api/blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: queryText }),
      });
      const data = await res.json();
      if (res.ok && data?.title) {
        setBlueprint(data);
        if (typeof data.hoursSavedPerWeek === "number") {
          setHoursPerWeek(data.hoursSavedPerWeek);
        }
      }
    } finally {
      setLoading(false);
    }
  }

  function handleSendToAudit() {
    const formattedBrief = [
      `Generated Blueprint: ${blueprint.title} (${blueprint.timeline})`,
      `• Recommended Stack: ${blueprint.stack.join(", ")}`,
      `• Est. Impact: ~${annualHoursSaved.toLocaleString()} hrs/yr reclaimed ($${annualSavingsUsd.toLocaleString()}/yr value)`,
      `• Bottleneck Described: ${prompt.trim()}`,
    ].join("\n");

    window.dispatchEvent(
      new CustomEvent(BLUEPRINT_EVENT, {
        detail: {
          scope: blueprint.scope,
          brief: formattedBrief,
        },
      })
    );

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section
      id="simulator"
      className="relative border-y border-line/70 bg-surface/35 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-accent uppercase">
              02 // INTERACTIVE ARCHITECTURE LAB
            </p>
            <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Describe your bottleneck. See the system architecture live.
            </h2>
            <p className="mt-3 text-base text-muted">
              Test a preset or describe any manual workflow below to generate a
              custom stack, execution pipeline, and annual ROI estimate.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Prompt Input + ROI Calculator */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="glow-border rounded-3xl border border-line bg-bg/90 p-6">
                <label
                  htmlFor="bottleneck-input"
                  className="block font-mono text-[11px] tracking-wider text-accent uppercase"
                >
                  1. Describe what slows your team down
                </label>

                <textarea
                  id="bottleneck-input"
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., We manually copy invoices from email into our accounting tool and send WhatsApp updates..."
                  className="mt-3 w-full resize-none rounded-xl border border-line bg-surface/80 p-3.5 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />

                {/* Quick Presets */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setPrompt(item.prompt);
                        generateBlueprint(item.prompt);
                      }}
                      className="rounded-lg border border-line/80 bg-surface/60 px-2.5 py-1 font-mono text-[10px] text-muted transition hover:border-accent/50 hover:text-accent"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={loading || prompt.trim().length < 6}
                  onClick={() => generateBlueprint()}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-head text-sm font-bold text-accent-ink shadow-[0_0_24px_-6px_rgba(19,216,248,0.6)] transition hover:brightness-110 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Architecting Pipeline...</span>
                  ) : (
                    <>
                      <span>Generate Live Architecture</span>
                      <span>⚡</span>
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            {/* Interactive ROI & Time Reclaimed Calculator */}
            <Reveal delay={0.14}>
              <div className="glow-border rounded-3xl border border-line bg-bg/90 p-6">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="tracking-wider text-accent uppercase">
                    2. ROI & Time Reclaimed Estimator
                  </span>
                  <span className="text-muted">85% automation target</span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex justify-between font-mono text-xs">
                      <span className="text-muted">Manual work / person</span>
                      <span className="text-text">{hoursPerWeek} hrs/wk</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={40}
                      value={hoursPerWeek}
                      onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#13d8f8]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono text-xs">
                      <span className="text-muted">Team members affected</span>
                      <span className="text-text">
                        {teamMembers} {teamMembers === 1 ? "person" : "people"}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={15}
                      value={teamMembers}
                      onChange={(e) => setTeamMembers(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#13d8f8]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono text-xs">
                      <span className="text-muted">Avg. hourly value</span>
                      <span className="text-text">${hourlyRate}/hr</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={120}
                      step={5}
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#13d8f8]"
                    />
                  </div>
                </div>

                {/* Live Calculated Output */}
                <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-accent/30 bg-accent/8 p-4">
                  <div>
                    <p className="font-mono text-[10px] text-muted uppercase">
                      Annual Hours Saved
                    </p>
                    <p className="mt-1 font-head text-2xl font-bold text-accent">
                      {annualHoursSaved.toLocaleString()} hrs
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-muted uppercase">
                      Est. Annual Value
                    </p>
                    <p className="mt-1 font-head text-2xl font-bold text-emerald-400">
                      ${annualSavingsUsd.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Generated System Architecture Blueprint */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="glow-border flex h-full flex-col justify-between rounded-3xl border border-accent/35 bg-bg/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] md:p-8">
                <div>
                  {/* Top Metadata Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-4 font-mono text-[11px]">
                    <div className="flex items-center gap-2 text-accent">
                      <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
                      <span>BLUEPRINT // READY</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-line bg-surface px-2.5 py-0.5 text-muted">
                        EST. BUILD: {blueprint.timeline}
                      </span>
                      <span className="rounded-md border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-accent">
                        {blueprint.scope}
                      </span>
                    </div>
                  </div>

                  {/* Blueprint Title & Stack */}
                  <h3 className="mt-5 font-head text-2xl font-bold text-text">
                    {blueprint.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {blueprint.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-surface/90 px-3 py-1 font-mono text-xs text-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* 3-Node Execution Pipeline */}
                  <div className="mt-7 space-y-3.5">
                    {blueprint.steps.map((step, idx) => (
                      <motion.div
                        key={`${blueprint.title}-${step.stage}`}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.24, delay: idx * 0.08 }}
                        className="rounded-2xl border border-line/90 bg-surface/75 p-4"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-semibold text-accent">
                            {step.stage}
                          </span>
                          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                            {step.latency}
                          </span>
                        </div>
                        <p className="mt-1.5 font-head text-base font-bold text-text">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm text-muted">{step.detail}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-5">
                  <p className="font-mono text-xs text-muted">
                    100% code & workflow ownership on handoff
                  </p>
                  <button
                    type="button"
                    onClick={handleSendToAudit}
                    className="rounded-xl bg-accent px-5 py-3 font-head text-sm font-bold text-accent-ink shadow-[0_0_24px_-6px_rgba(19,216,248,0.65)] transition hover:brightness-110"
                  >
                    Build this system →
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}