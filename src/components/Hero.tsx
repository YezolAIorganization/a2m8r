"use client";

import DecodeText from "@/components/DecodeText";
import HeroBackground from "@/components/HeroBackground";
import HeroHudStage from "@/components/HeroHudStage";
import MagneticButton from "@/components/MagneticButton";
import Reveal from "@/components/Reveal";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=923715879074&text=Hi%20a2m8r%2C%20I%27d%20like%20to%20discuss%20an%20automation%20or%20build.";

export default function Hero() {
  return (
    <section className="bg-arch-grid relative flex min-h-[90vh] items-center overflow-hidden border-b border-line/70 py-20 md:py-28">
      <HeroBackground />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(19,216,248,0.18),transparent_70%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-bg to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core Value Proposition & Actions */}
          <div className="lg:col-span-7">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <DecodeText
                  text="AUTOMATION + CUSTOM SOFTWARE STUDIO"
                  delay={0.5}
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-6 font-head text-4xl leading-[1.06] font-bold tracking-[-0.025em] text-text sm:text-5xl md:text-6xl">
                We automate the work{" "}
                <span className="text-luminous">
                  you shouldn&apos;t be doing, and build the tools you need.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Tell us what slows your business down and we&apos;ll turn it into
                a system that runs on its own—with clean handoff and full code
                ownership.
              </p>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="#contact"
                  className="rounded-xl bg-accent px-6 py-3.5 font-head text-sm font-bold text-accent-ink shadow-[0_0_28px_-6px_rgba(19,216,248,0.65)] transition hover:brightness-110"
                >
                  Get a free audit →
                </MagneticButton>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-border group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-surface/80 px-6 py-3.5 font-head text-sm font-semibold text-text shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-emerald-200"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]" />
                  <span>Message us on WhatsApp</span>
                  <span className="font-mono text-xs text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-300">
                    ↗
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.46}>
              <div className="glass-panel glow-border mt-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line/80 px-5 py-3.5 font-mono text-[11px]">
                <div className="flex items-center gap-2.5 text-accent">
                  <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
                  <span>a2m8r.pipeline // active</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-muted">
                  <span>NDA-SAFE</span>
                  <span className="text-line">•</span>
                  <span>100% CLIENT OWNERSHIP</span>
                  <span className="text-line">•</span>
                  <span className="text-text/90">DEALT OVER 100 PROJECTS</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive 3D HUD Stage */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <HeroHudStage />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}