"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Pillar = {
  code: string;
  title: string;
  description: string;
};

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const PILLARS: Pillar[] = [
  {
    code: "01 // ONE TEAM",
    title: "Automation + development under one roof",
    description:
      "Most agencies only stitch no-code tools together or only write custom apps. We do both—so your frontend, backend, and AI workflows work as a single system.",
  },
  {
    code: "02 // OWNERSHIP",
    title: "You own every line of code and workflow",
    description:
      "No black-box retainers or locked accounts. Everything is deployed into your own infrastructure with full repository access and clear handoff documentation.",
  },
  {
    code: "03 // NDA SAFE",
    title: "Built with strict confidentiality from day one",
    description:
      "Your internal processes, customer data, and proprietary logic stay strictly private. We happily sign mutual NDAs before looking at your systems.",
  },
  {
    code: "04 // ZERO BLOAT",
    title: "Direct engineering—no middlemen",
    description:
      "You talk directly with the people designing and building your system. Fast feedback loops, honest technical advice, and clear milestones.",
  },
];

const FAQS: FaqItem[] = [
  {
    id: "free-audit",
    question: "What happens during the free audit?",
    answer:
      "You share what is slowing your team down or what you want to build. We review your current workflow, spot where automation or custom software saves the most effort, and send back a clear architecture plan and scope—with zero obligation.",
  },
  {
    id: "automation-vs-dev",
    question: "How do I know if I need an automation or a custom app?",
    answer:
      "If your existing tools already hold your data and just need to talk to each other or run AI tasks, workflow automation is usually the fastest path. If you need a custom customer portal, internal dashboard, mobile app, or storefront, we build the software and wire the automations directly into it.",
  },
  {
    id: "ownership",
    question: "Who owns the code, workflows, and accounts after launch?",
    answer:
      "You do, completely. We build inside your cloud, GitHub, and automation workspaces so you have full ownership, admin control, and documentation from the moment we hand over.",
  },
  {
    id: "nda",
    question: "Can you sign an NDA before we share internal details?",
    answer:
      "Yes. Confidentiality is standard across our client work. We can sign your NDA—or provide ours—before any walkthrough or system access.",
  },
  {
    id: "maintenance",
    question: "Do you offer support after the project goes live?",
    answer:
      "Every build includes a post-launch stabilization window and clear walkthrough docs so your team can run it confidently. If you want ongoing monitoring, updates, or new features later, we offer flexible support options.",
  },
];

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -300, y: -300 });
  const [isHovered, setIsHovered] = useState(false);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className="relative rounded-2xl border border-line bg-surface/75 p-6 backdrop-blur-md"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px hidden rounded-2xl transition-opacity duration-300 lg:block"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(340px circle at ${mousePos.x}px ${mousePos.y}px, rgba(19, 216, 248, 0.45), transparent 45%)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />

      <span className="font-mono text-[11px] tracking-wider text-accent">
        {pillar.code}
      </span>
      <h3 className="mt-2.5 font-head text-lg font-bold text-text sm:text-xl">
        {pillar.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {pillar.description}
      </p>
    </motion.div>
  );
}

export default function WhyAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <>
      {/* Why a2m8r */}
      <section id="why" className="relative py-24 md:py-32">
        <div className="mx-auto w-full max-w-6xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Why a2m8r
            </p>
            <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
              Engineered to run without babysitting.
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              We focus on clean architecture, full client ownership, and
              systems built around how your business actually works.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {PILLARS.map((pillar, idx) => (
              <PillarCard key={pillar.code} pillar={pillar} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="relative py-20 md:py-28">
        <div className="mx-auto w-full max-w-4xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-left md:text-center"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              FAQ
            </p>
            <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Common questions, straight answers.
            </h2>
          </motion.div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-accent/50 bg-surface/90 shadow-[0_0_30px_-14px_rgba(19,216,248,0.28)]"
                      : "border-line bg-surface/55 hover:border-muted/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="font-head text-base font-semibold text-text sm:text-lg">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-colors ${
                        isOpen
                          ? "border-accent/60 bg-accent/15 text-accent"
                          : "border-line bg-bg/70 text-muted"
                      }`}
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line/60 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}