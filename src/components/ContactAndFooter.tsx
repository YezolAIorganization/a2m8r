"use client";

import { useEffect, useState, type FormEvent } from "react";
import { BLUEPRINT_EVENT } from "@/components/BlueprintConfigurator";
import A2m8rLogoMark from "@/components/A2m8rLogoMark";

const PROJECT_TYPES = [
  "Workflow Automation",
  "AI Agents & Chatbots",
  "Website / Web App",
  "Mobile App / Store",
  "Not sure — need audit",
];

const SOCIAL_CHANNELS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCGb6a11EG-7NTcZr2Mu7Rhg",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@a2m8r0?_r=1&_t=ZS-9C9ZumXkisn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shahisl?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/a2m8rX",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/a2m8_r?avpt=bm1kaTFseG9oaXl2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1KBh7eNHhP/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

const CONTACT_EMAIL = "teama2m8r.hello@gmail.com";
const WHATSAPP_DISPLAY = "+92 371 5879074";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=923715879074&text=Hi%20a2m8r%2C%20I%27d%20like%20to%20discuss%20an%20automation%20or%20build.";

export default function ContactAndFooter() {
  const [selectedScope, setSelectedScope] = useState<string>(PROJECT_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [ndaRequired, setNdaRequired] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [blueprintAttached, setBlueprintAttached] = useState(false);

  useEffect(() => {
    function onInjectBlueprint(e: Event) {
      const custom = e as CustomEvent<{ scope?: string; brief?: string }>;
      if (custom.detail?.scope && PROJECT_TYPES.includes(custom.detail.scope)) {
        setSelectedScope(custom.detail.scope);
      }
      if (custom.detail?.brief) {
        setMessage(custom.detail.brief);
        setBlueprintAttached(true);
        setSubmitted(false);
        setError("");
      }
    }

    window.addEventListener(BLUEPRINT_EVENT, onInjectBlueprint);
    return () => window.removeEventListener(BLUEPRINT_EVENT, onInjectBlueprint);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        "Please fill in your name, email, and a quick note on what you need."
      );
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          scope: selectedScope,
          message: message.trim(),
          ndaRequired,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Could not submit request.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. You can also message us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyEmail() {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  }

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodeURIComponent(`[a2m8r Audit] ${selectedScope}`)}`;

  return (
    <>
      <section id="contact" className="relative py-24 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(19,216,248,0.12),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Start a project
            </p>
            <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
              Tell us what you want off your plate.
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Send a quick breakdown for a free workflow & build audit, email us
              directly, or start a chat on WhatsApp.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Free Audit & Project Request Form */}
            <div className="glow-border rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 bg-accent/15 text-accent shadow-[0_0_24px_rgba(19,216,248,0.35)]">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="mt-4 font-mono text-xs uppercase tracking-widest text-accent">
                    AUDIT REQUEST SENT
                  </p>
                  <h3 className="mt-2 font-head text-2xl font-bold text-text">
                    Thanks, {name}. We&apos;ve received your notes.
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted">
                    We&apos;ll follow up at{" "}
                    <span className="text-text">{email}</span> with an initial
                    architecture plan for{" "}
                    <span className="text-accent">{selectedScope}</span>
                    {ndaRequired ? " and a mutual NDA." : "."}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      Fast-track on WhatsApp ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage("");
                        setBlueprintAttached(false);
                      }}
                      className="rounded-xl border border-line bg-bg/80 px-4 py-2.5 font-mono text-xs text-text transition hover:border-accent/50 hover:text-accent"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {blueprintAttached && (
                    <div className="flex items-center justify-between rounded-xl border border-accent/40 bg-accent/10 px-3.5 py-2.5 font-mono text-xs text-accent">
                      <span>✓ Simulator blueprint attached to your brief</span>
                      <button
                        type="button"
                        onClick={() => {
                          setMessage("");
                          setBlueprintAttached(false);
                        }}
                        className="text-[11px] text-muted underline hover:text-text"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-muted">
                      What are we building or automating?
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((scope) => {
                        const active = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                              active
                                ? "border-accent bg-accent/15 text-accent shadow-[0_0_16px_-4px_rgba(19,216,248,0.4)]"
                                : "border-line bg-bg/70 text-muted hover:border-muted/60 hover:text-text"
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs text-muted"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-1.5 w-full rounded-xl border border-line bg-bg/90 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs text-muted"
                      >
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-1.5 w-full rounded-xl border border-line bg-bg/90 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs text-muted"
                    >
                      Current bottleneck or project idea
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the manual process you want automated or the product you want built..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-line bg-bg/90 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 text-xs text-muted select-none">
                    <input
                      type="checkbox"
                      checked={ndaRequired}
                      onChange={(e) => setNdaRequired(e.target.checked)}
                      className="h-4 w-4 rounded border-line bg-bg accent-accent"
                    />
                    <span>Send a mutual NDA before we review internal workflows</span>
                  </label>

                  {error && (
                    <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-accent px-6 py-3.5 font-head text-sm font-bold text-accent-ink shadow-[0_0_28px_-6px_rgba(19,216,248,0.65)] transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {submitting
                      ? "Sending Audit Request..."
                      : "Get Free Audit & Blueprint →"}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Direct Email + WhatsApp + Social Channels */}
            <div className="space-y-5 lg:col-span-5">
              {/* Direct Email Card */}
              <div className="glow-border rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">
                    DIRECT EMAIL
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    FREE AUDIT
                  </span>
                </div>
                <h3 className="mt-3 font-head text-xl font-bold text-text">
                  Email the engineering team
                </h3>
                <p className="mt-2 font-mono text-xs text-accent break-all">
                  {CONTACT_EMAIL}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Send your workflow notes, specs, or Loom walkthrough directly
                  and we&apos;ll reply with a clear architecture plan.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent/50 bg-accent/10 px-3 py-3 font-head text-xs font-semibold text-accent transition hover:bg-accent hover:text-accent-ink sm:text-sm"
                  >
                    Open Gmail ↗
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center rounded-xl border border-line bg-bg/80 px-3 py-3 font-mono text-xs text-text transition hover:border-accent/50 hover:text-accent"
                  >
                    {copiedEmail ? "Copied ✓" : "Copy Email"}
                  </button>
                </div>
              </div>

              {/* WhatsApp Direct Card */}
              <div className="glow-border rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400">
                    {WHATSAPP_DISPLAY}
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-emerald-400">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    WhatsApp Direct
                  </span>
                </div>
                <h3 className="mt-3 font-head text-xl font-bold text-text">
                  Prefer chatting on WhatsApp?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Drop a voice note or quick summary of your workflow. No
                  sales script—you message directly with our build team.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 font-head text-sm font-semibold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20"
                >
                  Chat on WhatsApp ↗
                </a>
              </div>

              {/* Official Social Channels Card */}
              <div className="rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">
                    OFFICIAL CHANNELS
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    @a2m8r
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Follow build breakdowns, automation demos, and engineering
                  updates across our channels.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SOCIAL_CHANNELS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-bg/80 px-3 py-2.5 font-mono text-xs text-muted transition hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                    >
                      <span className="text-muted transition group-hover:text-accent">
                        {social.icon}
                      </span>
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line/80 bg-surface/40 py-12">
        <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 px-5 md:flex-row md:items-start">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-head text-xl font-bold tracking-tight text-text"
            >
              <A2m8rLogoMark size={38} animateOnMount={false} />
              <span className="tracking-wide">a2m8r</span>
            </a>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted">
              Automation + Development studio. Autonomous workflows, AI agents,
              and custom web & mobile software built with full client ownership.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-accent"
              >
                {CONTACT_EMAIL}
              </a>
              <span>·</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-300"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {SOCIAL_CHANNELS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-bg/80 text-muted transition hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted md:pt-1"
          >
            <a href="#services" className="transition hover:text-accent">
              Services
            </a>
            <a href="#simulator" className="transition hover:text-accent">
              Simulator
            </a>
            <a href="#process" className="transition hover:text-accent">
              Process
            </a>
            <a href="#work" className="transition hover:text-accent">
              Work
            </a>
            <a href="#faq" className="transition hover:text-accent">
              FAQ
            </a>
            <a href="#contact" className="transition hover:text-accent">
              Contact
            </a>
          </nav>
        </div>

        <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col justify-between gap-3 border-t border-line/60 px-5 pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
          <p>© 2026 a2m8r. All rights reserved.</p>
          <p>Confidentiality & mutual NDA available on request.</p>
        </div>
      </footer>
    </>
  );
}