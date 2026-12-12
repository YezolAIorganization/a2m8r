"use client";

import { motion } from "motion/react";

const NODES = [
  {
    id: "trigger",
    label: "Incoming Request",
    sub: "Form · Webhook · Chat",
    x: 90,
    y: 70,
    delay: 0.2,
  },
  {
    id: "agent",
    label: "AI & Logic Router",
    sub: "Enrich · Classify · Decide",
    x: 330,
    y: 165,
    delay: 0.45,
    primary: true,
  },
  {
    id: "crm",
    label: "CRM & Database",
    sub: "Sync records automatically",
    x: 575,
    y: 70,
    delay: 0.7,
  },
  {
    id: "app",
    label: "Custom App & Alerts",
    sub: "Dashboard · WhatsApp · Slack",
    x: 575,
    y: 260,
    delay: 0.9,
  },
];

const PATHS = [
  {
    id: "p1",
    d: "M 185 70 C 255 70, 260 165, 330 165",
    duration: 2.6,
    delay: 0,
  },
  {
    id: "p2",
    d: "M 425 165 C 495 165, 500 70, 575 70",
    duration: 2.6,
    delay: 1.1,
  },
  {
    id: "p3",
    d: "M 425 165 C 495 165, 500 260, 575 260",
    duration: 2.6,
    delay: 1.5,
  },
];

export default function HeroWorkflow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-12 w-full max-w-4xl rounded-2xl border border-line/80 bg-surface/75 p-4 shadow-[0_0_60px_-15px_rgba(19,216,248,0.18)] backdrop-blur-md sm:p-6"
    >
      {/* Top status bar */}
      <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-3 text-xs text-muted">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono tracking-wide text-text/90">
            a2m8r.pipeline // active
          </span>
        </div>
        <span className="hidden font-mono text-[11px] text-accent/90 sm:inline">
          AUTOMATION + CUSTOM BUILD
        </span>
      </div>

      {/* Desktop / Tablet SVG Diagram */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 760 330"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Automated workflow diagram connecting incoming requests through an AI logic router to CRM and custom apps"
        >
          <defs>
            <linearGradient id="cableGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#13D8F8" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#13D8F8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#13D8F8" stopOpacity="0.15" />
            </linearGradient>
            <filter id="nodeGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base static cables */}
          {PATHS.map((path) => (
            <path
              key={path.id}
              d={path.d}
              fill="none"
              stroke="#1E2430"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}

          {/* Animated glowing pulse paths */}
          {PATHS.map((path) => (
            <motion.path
              key={`${path.id}-pulse`}
              d={path.d}
              fill="none"
              stroke="url(#cableGlow)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0.28, pathOffset: 0, opacity: 0 }}
              animate={{
                pathOffset: [0, 1],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: path.duration,
                delay: path.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

          {/* Workflow Nodes */}
          {NODES.map((node) => {
            const boxWidth = 175;
            const boxHeight = 68;
            const left = node.x - boxWidth / 2;
            const top = node.y - boxHeight / 2;

            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: node.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Ambient glow behind primary router node */}
                {node.primary && (
                  <motion.rect
                    x={left - 4}
                    y={top - 4}
                    width={boxWidth + 8}
                    height={boxHeight + 8}
                    rx="16"
                    fill="none"
                    stroke="#13D8F8"
                    strokeWidth="1.5"
                    filter="url(#nodeGlow)"
                    animate={{ opacity: [0.35, 0.85, 0.35] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}

                {/* Card container */}
                <rect
                  x={left}
                  y={top}
                  width={boxWidth}
                  height={boxHeight}
                  rx="13"
                  fill="#0B0E13"
                  stroke={node.primary ? "#13D8F8" : "#1E2430"}
                  strokeWidth={node.primary ? "1.5" : "1.2"}
                />

                {/* Status dot */}
                <circle
                  cx={left + 16}
                  cy={top + 22}
                  r="4"
                  fill={node.primary ? "#13D8F8" : "#8B93A1"}
                />

                {/* Title */}
                <text
                  x={left + 28}
                  y={top + 26}
                  fill="#F5F7FA"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-head), sans-serif"
                >
                  {node.label}
                </text>

                {/* Subtitle */}
                <text
                  x={left + 16}
                  y={top + 48}
                  fill="#8B93A1"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  {node.sub}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Compact Vertical Pipeline (60fps friendly, zero horizontal overflow) */}
      <div className="flex flex-col gap-3 sm:hidden">
        {NODES.map((node, idx) => (
          <div key={node.id} className="relative">
            <div
              className={`rounded-xl border px-4 py-3 ${
                node.primary
                  ? "border-accent/70 bg-bg shadow-[0_0_24px_-6px_rgba(19,216,248,0.3)]"
                  : "border-line bg-bg/90"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    node.primary ? "bg-accent" : "bg-muted"
                  }`}
                />
                <span className="font-head text-sm font-semibold text-text">
                  {node.label}
                </span>
              </div>
              <p className="mt-1 pl-4 text-xs text-muted">{node.sub}</p>
            </div>

            {idx < NODES.length - 1 && (
              <div className="mx-auto h-3 w-0.5 overflow-hidden bg-line">
                <motion.div
                  className="h-full w-full bg-accent"
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{
                    duration: 1.4,
                    delay: idx * 0.35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}