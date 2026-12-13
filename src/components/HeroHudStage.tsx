"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const TELEMETRY_NODES = [
  { id: "N-01", label: "Webhook Intake", latency: "14ms", status: "ACTIVE" },
  { id: "N-02", label: "AI Agent Router", latency: "38ms", status: "SYNCED" },
  { id: "N-03", label: "CRM + Ledger Push", latency: "21ms", status: "VERIFIED" },
];

export default function HeroHudStage() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(1);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const orbX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const orbY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="glow-border relative overflow-hidden rounded-3xl border border-accent/30 bg-surface/80 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl"
      >
        {/* Ambient inner radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(19,216,248,0.22),transparent_70%)]"
        />

        {/* HUD Header Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-line/80 pb-3.5 font-mono text-[11px]">
          <div className="flex min-w-0 items-center gap-2 text-accent">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
            <span>CORE.ENGINE // v2.6</span>
          </div>
          <span className="shrink-0 rounded-md border border-line bg-bg/80 px-2 py-0.5 text-[10px] text-muted">
            LIVE SYSTEM VIEW
          </span>
        </div>

        {/* Interactive 3D Geodesic Reactor Core */}
        <div className="relative my-6 flex h-56 items-center justify-center">
          {/* Concentric Dashed Telemetry Rings */}
          <motion.div
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="absolute h-52 w-52 rounded-full border border-dashed border-accent/25"
          />
          <motion.div
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute h-38 w-38 rounded-full border border-accent/20"
          />

          {/* Parallax 3D Polyhedron + Monogram Core */}
          <motion.div
            style={reduceMotion ? undefined : { x: orbX, y: orbY }}
            className="relative flex items-center justify-center"
          >
            <svg
              width="176"
              height="176"
              viewBox="0 0 200 200"
              fill="none"
              className="drop-shadow-[0_0_24px_rgba(19,216,248,0.35)]"
            >
              {/* Outer Icosahedron Wireframe */}
              <polygon
                points="100,14 176,58 176,142 100,186 24,142 24,58"
                stroke="rgba(19, 216, 248, 0.65)"
                strokeWidth="1.5"
                fill="rgba(19, 216, 248, 0.04)"
              />
              {/* Inner Triangulated Facets */}
              <polygon
                points="100,38 154,130 46,130"
                stroke="rgba(244, 247, 251, 0.35)"
                strokeWidth="1.2"
                fill="rgba(19, 216, 248, 0.06)"
              />
              <line
                x1="100"
                y1="14"
                x2="100"
                y2="38"
                stroke="rgba(19, 216, 248, 0.5)"
              />
              <line
                x1="176"
                y1="58"
                x2="100"
                y2="38"
                stroke="rgba(19, 216, 248, 0.35)"
              />
              <line
                x1="24"
                y1="58"
                x2="100"
                y2="38"
                stroke="rgba(19, 216, 248, 0.35)"
              />
              <line
                x1="176"
                y1="142"
                x2="154"
                y2="130"
                stroke="rgba(19, 216, 248, 0.5)"
              />
              <line
                x1="24"
                y1="142"
                x2="46"
                y2="130"
                stroke="rgba(19, 216, 248, 0.5)"
              />
              <line
                x1="100"
                y1="186"
                x2="154"
                y2="130"
                stroke="rgba(19, 216, 248, 0.35)"
              />
              <line
                x1="100"
                y1="186"
                x2="46"
                y2="130"
                stroke="rgba(19, 216, 248, 0.35)"
              />

              {/* Vertex Nodes */}
              <circle cx="100" cy="14" r="3.5" fill="#13d8f8" />
              <circle cx="176" cy="58" r="3" fill="#f4f7fb" />
              <circle cx="176" cy="142" r="3.5" fill="#13d8f8" />
              <circle cx="100" cy="186" r="3" fill="#f4f7fb" />
              <circle cx="24" cy="142" r="3.5" fill="#13d8f8" />
              <circle cx="24" cy="58" r="3" fill="#f4f7fb" />
            </svg>

            {/* Center Badge */}
            <div className="absolute flex flex-col items-center rounded-xl border border-accent/40 bg-bg/90 px-3 py-1.5 font-mono text-[10px] shadow-[0_0_20px_rgba(19,216,248,0.3)]">
              <span className="font-bold tracking-wider text-text">a2m8r</span>
              <span className="text-[9px] text-accent">AUTO + DEV</span>
            </div>
          </motion.div>

          {/* Floating Corner Telemetry Pills */}
          <div className="absolute top-1 left-0 rounded-lg border border-line bg-bg/85 px-2.5 py-1 font-mono text-[10px] text-muted">
            UPTIME <span className="text-emerald-400">99.98%</span>
          </div>
          <div className="absolute right-0 bottom-1 rounded-lg border border-line bg-bg/85 px-2.5 py-1 font-mono text-[10px] text-muted">
            PROJECTS <span className="text-accent">100+ DELIVERED</span>
          </div>
        </div>

        {/* Interactive Pipeline Nodes */}
        <div className="space-y-2">
          {TELEMETRY_NODES.map((node, index) => {
            const isSelected = activeNode === index;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(index)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition ${
                  isSelected
                    ? "border-accent/60 bg-accent/12 text-text"
                    : "border-line/80 bg-bg/70 text-muted hover:border-line hover:text-text"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] text-accent">{node.id}</span>
                  <span className="font-sans text-xs font-medium">
                    {node.label}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[10px]">
                  <span className="text-muted">{node.latency}</span>
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
                    {node.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}