"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

type ServiceType =
  | "workflow"
  | "ai"
  | "data"
  | "integration"
  | "web"
  | "mobile"
  | "app"
  | "store";

type ServiceTrack = "automation" | "development";

type BentoServiceItem = {
  id: string;
  track: ServiceTrack;
  badge: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: ServiceType;
  blueprintTag: string;
  spanClass: string;
  featured?: boolean;
};

const BENTO_SERVICES: BentoServiceItem[] = [
  {
    id: "workflows",
    track: "automation",
    badge: "01 // AUTOMATION",
    title: "Workflow Automation",
    summary:
      "End-to-end pipelines in n8n, Make, and Zapier that connect your forms, CRM, email, and internal tools so repetitive multi-step tasks run without manual handoffs.",
    deliverables: ["Error-handled branches", "Webhook triggers", "Live alerts"],
    icon: "workflow",
    blueprintTag: "TRIGGER → ROUTER → SYNC",
    spanClass: "md:col-span-7",
    featured: true,
  },
  {
    id: "ai-agents",
    track: "automation",
    badge: "01 // AUTOMATION",
    title: "AI Agents & Chatbots",
    summary:
      "Custom-trained on your business rules to qualify leads, triage WhatsApp & web support, update records, and escalate edge cases to your team.",
    deliverables: ["WhatsApp & web agents", "Knowledge retrieval", "Human handoff"],
    icon: "ai",
    blueprintTag: "CONTEXT → LLM → ACTION",
    spanClass: "md:col-span-5",
    featured: true,
  },
  {
    id: "data-reports",
    track: "automation",
    badge: "01 // AUTOMATION",
    title: "Reports & Data Sync",
    summary:
      "Eliminate copy-paste across sheets and databases with scheduled data pipelines and clean executive digests.",
    deliverables: ["Sheet & DB sync", "Scheduled digests"],
    icon: "data",
    blueprintTag: "EXTRACT → CLEAN → REPORT",
    spanClass: "md:col-span-4",
  },
  {
    id: "websites",
    track: "development",
    badge: "02 // DEVELOPMENT",
    title: "Websites & Landing Pages",
    summary:
      "Modern Next.js interfaces engineered for sub-second loads, crisp motion, mobile-first layouts, and built-in lead capture.",
    deliverables: ["Mobile-first UI", "SEO & share cards"],
    icon: "web",
    blueprintTag: "EDGE CDN → MOTION UI → LEAD",
    spanClass: "md:col-span-4",
  },
  {
    id: "mobile-apps",
    track: "development",
    badge: "02 // DEVELOPMENT",
    title: "Mobile Apps",
    summary:
      "Cross-platform iOS and Android apps with native feel wired directly to your backend and push notifications.",
    deliverables: ["iOS & Android", "Push & offline sync"],
    icon: "mobile",
    blueprintTag: "iOS / ANDROID ⇄ REALTIME API",
    spanClass: "md:col-span-4",
  },
  {
    id: "web-apps",
    track: "development",
    badge: "02 // DEVELOPMENT",
    title: "Web Apps & Dashboards",
    summary:
      "Role-based internal portals, client dashboards, and SaaS platforms with authentication, real-time data views, and clean controls tailored to how your team operates.",
    deliverables: ["Auth & roles", "Live database views", "Admin controls"],
    icon: "app",
    blueprintTag: "AUTH → LIVE STATE → CONTROLS",
    spanClass: "md:col-span-7",
    featured: true,
  },
  {
    id: "integrations",
    track: "automation",
    badge: "01 // AUTOMATION",
    title: "Custom Integrations & APIs",
    summary:
      "Bespoke Node.js and Python middleware that bridges legacy tools, private APIs, and complex business logic reliably.",
    deliverables: ["REST & webhook bridges", "Retry queues", "Full code ownership"],
    icon: "integration",
    blueprintTag: "API A ⇄ BRIDGE ⇄ API B",
    spanClass: "md:col-span-5",
    featured: true,
  },
  {
    id: "ecommerce",
    track: "development",
    badge: "02 // DEVELOPMENT",
    title: "E-Commerce Stores",
    summary:
      "High-converting storefronts and checkout flows wired directly into order routing, customer updates, and inventory tracking.",
    deliverables: ["Custom storefront", "Payment gateways", "Order & stock sync"],
    icon: "store",
    blueprintTag: "CHECKOUT → PAYMENT → FULFILL",
    spanClass: "md:col-span-12",
  },
];

const TOOLS_TOP = [
  "n8n",
  "Make",
  "Zapier",
  "OpenAI",
  "Anthropic",
  "WhatsApp Cloud API",
  "Webhooks",
  "REST APIs",
];

const TOOLS_BOTTOM = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Supabase",
  "PostgreSQL",
  "Stripe",
];

function LiveBlueprint({
  type,
  tall = false,
}: {
  type: ServiceType;
  tall?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-line/90 bg-[#080B10] p-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(19,216,248,0.12),transparent_70%)]"
      />
      <svg
        viewBox="0 0 360 92"
        className={`relative z-10 w-full overflow-visible ${
          tall ? "h-24 sm:h-28" : "h-20"
        }`}
        aria-hidden="true"
      >
        {type === "workflow" && (
          <>
            <path d="M 55 46 L 155 46" stroke="#1E2430" strokeWidth="2" />
            <path d="M 205 46 L 305 24" stroke="#1E2430" strokeWidth="2" />
            <path d="M 205 46 L 305 68" stroke="#1E2430" strokeWidth="2" />
            <motion.circle
              r="3.5"
              fill="#13D8F8"
              animate={{ cx: [55, 155, 305], cy: [46, 46, 24] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              r="3.5"
              fill="#13D8F8"
              animate={{ cx: [55, 155, 305], cy: [46, 46, 68] }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <rect
              x="16"
              y="30"
              width="54"
              height="32"
              rx="7"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="43"
              y="49"
              textAnchor="middle"
              fill="#8B93A1"
              fontSize="9"
              fontFamily="monospace"
            >
              EVENT
            </text>
            <rect
              x="148"
              y="28"
              width="64"
              height="36"
              rx="8"
              fill="#11151C"
              stroke="#13D8F8"
              strokeWidth="1.3"
            />
            <text
              x="180"
              y="49"
              textAnchor="middle"
              fill="#13D8F8"
              fontSize="9"
              fontFamily="monospace"
            >
              ROUTER
            </text>
            <rect
              x="292"
              y="10"
              width="54"
              height="26"
              rx="6"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="319"
              y="26"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="8.5"
              fontFamily="monospace"
            >
              CRM
            </text>
            <rect
              x="292"
              y="54"
              width="54"
              height="26"
              rx="6"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="319"
              y="70"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="8.5"
              fontFamily="monospace"
            >
              ALERT
            </text>
          </>
        )}

        {type === "ai" && (
          <>
            <rect
              x="18"
              y="18"
              width="96"
              height="24"
              rx="12"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="66"
              y="33"
              textAnchor="middle"
              fill="#8B93A1"
              fontSize="8.5"
              fontFamily="monospace"
            >
              Incoming Query
            </text>
            <motion.circle
              cx="180"
              cy="46"
              r="22"
              fill="rgba(19,216,248,0.12)"
              stroke="#13D8F8"
              strokeWidth="1.4"
              animate={{ scale: [0.95, 1.07, 0.95] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            />
            <text
              x="180"
              y="49"
              textAnchor="middle"
              fill="#13D8F8"
              fontSize="9.5"
              fontWeight="bold"
              fontFamily="monospace"
            >
              AI
            </text>
            <motion.line
              x1="114"
              y1="30"
              x2="156"
              y2="42"
              stroke="#13D8F8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              animate={{ strokeDashoffset: [16, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.line
              x1="204"
              y1="50"
              x2="246"
              y2="62"
              stroke="#13D8F8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              animate={{ strokeDashoffset: [16, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <rect
              x="246"
              y="50"
              width="96"
              height="24"
              rx="12"
              fill="#11151C"
              stroke="#13D8F8"
              strokeOpacity="0.6"
            />
            <text
              x="294"
              y="65"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="8.5"
              fontFamily="monospace"
            >
              Qualified + Booked
            </text>
          </>
        )}

        {type === "data" && (
          <>
            {[0, 1, 2].map((row) => (
              <g key={row} transform={`translate(24, ${14 + row * 23})`}>
                <rect
                  x="0"
                  y="0"
                  width="120"
                  height="16"
                  rx="4"
                  fill="#11151C"
                  stroke="#1E2430"
                />
                <motion.rect
                  x="6"
                  y="5"
                  height="6"
                  rx="3"
                  fill="#13D8F8"
                  initial={{ width: 20 }}
                  animate={{ width: [28, 92, 28] }}
                  transition={{
                    duration: 2.8,
                    delay: row * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </g>
            ))}
            <path
              d="M 156 46 L 204 46"
              stroke="#13D8F8"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <rect
              x="216"
              y="16"
              width="120"
              height="60"
              rx="8"
              fill="#11151C"
              stroke="#13D8F8"
              strokeOpacity="0.6"
            />
            <text
              x="276"
              y="42"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="9.5"
              fontFamily="monospace"
            >
              CLEAN REPORT
            </text>
            <text
              x="276"
              y="57"
              textAnchor="middle"
              fill="#13D8F8"
              fontSize="8"
              fontFamily="monospace"
            >
              AUTO-SYNCED
            </text>
          </>
        )}

        {type === "integration" && (
          <>
            <rect
              x="20"
              y="24"
              width="76"
              height="44"
              rx="8"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="58"
              y="49"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="9"
              fontFamily="monospace"
            >
              SYSTEM A
            </text>
            <rect
              x="264"
              y="24"
              width="76"
              height="44"
              rx="8"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="302"
              y="49"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="9"
              fontFamily="monospace"
            >
              SYSTEM B
            </text>
            <rect
              x="136"
              y="20"
              width="88"
              height="52"
              rx="10"
              fill="#11151C"
              stroke="#13D8F8"
              strokeWidth="1.4"
            />
            <text
              x="180"
              y="44"
              textAnchor="middle"
              fill="#13D8F8"
              fontSize="8.5"
              fontFamily="monospace"
            >
              CUSTOM API
            </text>
            <text
              x="180"
              y="57"
              textAnchor="middle"
              fill="#8B93A1"
              fontSize="7.5"
              fontFamily="monospace"
            >
              TRANSFORM
            </text>
            <motion.circle
              r="3"
              fill="#13D8F8"
              animate={{ cx: [96, 136, 224, 264] }}
              cy="40"
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              r="3"
              fill="#13D8F8"
              animate={{ cx: [264, 224, 136, 96] }}
              cy="54"
              transition={{
                duration: 1.8,
                delay: 0.9,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </>
        )}

        {type === "web" && (
          <>
            <rect
              x="36"
              y="10"
              width="288"
              height="72"
              rx="8"
              fill="#11151C"
              stroke="#1E2430"
            />
            <line x1="36" y1="24" x2="324" y2="24" stroke="#1E2430" />
            <circle cx="48" cy="17" r="2.2" fill="#8B93A1" />
            <circle cx="56" cy="17" r="2.2" fill="#8B93A1" />
            <motion.rect
              x="52"
              y="34"
              width="130"
              height="10"
              rx="3"
              fill="#F5F7FA"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <rect
              x="52"
              y="50"
              width="96"
              height="6"
              rx="3"
              fill="#8B93A1"
              fillOpacity="0.5"
            />
            <rect x="52" y="62" width="54" height="12" rx="4" fill="#13D8F8" />
            <motion.rect
              x="206"
              y="33"
              width="102"
              height="41"
              rx="6"
              fill="#0B0E13"
              stroke="#13D8F8"
              strokeOpacity="0.6"
              animate={{ y: [33, 30, 33] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        {type === "app" && (
          <>
            <rect
              x="30"
              y="10"
              width="300"
              height="72"
              rx="8"
              fill="#11151C"
              stroke="#1E2430"
            />
            <rect
              x="30"
              y="10"
              width="54"
              height="72"
              rx="8"
              fill="#0B0E13"
              stroke="#1E2430"
            />
            <rect
              x="96"
              y="20"
              width="66"
              height="22"
              rx="5"
              fill="#0B0E13"
              stroke="#13D8F8"
              strokeOpacity="0.6"
            />
            <rect
              x="172"
              y="20"
              width="66"
              height="22"
              rx="5"
              fill="#0B0E13"
              stroke="#1E2430"
            />
            <rect
              x="248"
              y="20"
              width="68"
              height="22"
              rx="5"
              fill="#0B0E13"
              stroke="#1E2430"
            />
            {[0, 1, 2, 3, 4].map((bar) => (
              <motion.rect
                key={bar}
                x={104 + bar * 42}
                y={52}
                width="26"
                rx="3"
                fill="#13D8F8"
                fillOpacity={0.35 + bar * 0.14}
                animate={{ height: [10, 22, 10] }}
                transition={{ duration: 2, delay: bar * 0.2, repeat: Infinity }}
              />
            ))}
          </>
        )}

        {type === "mobile" && (
          <>
            <rect
              x="148"
              y="6"
              width="64"
              height="80"
              rx="12"
              fill="#11151C"
              stroke="#13D8F8"
              strokeWidth="1.3"
            />
            <rect
              x="170"
              y="11"
              width="20"
              height="3"
              rx="1.5"
              fill="#1E2430"
            />
            <motion.rect
              x="156"
              y="22"
              width="48"
              height="18"
              rx="4"
              fill="#13D8F8"
              fillOpacity="0.18"
              stroke="#13D8F8"
              strokeOpacity="0.5"
              animate={{ scale: [0.97, 1.02, 0.97] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <rect
              x="156"
              y="46"
              width="48"
              height="10"
              rx="3"
              fill="#1E2430"
            />
            <rect
              x="156"
              y="60"
              width="34"
              height="10"
              rx="3"
              fill="#1E2430"
            />
          </>
        )}

        {type === "store" && (
          <>
            <rect
              x="28"
              y="18"
              width="78"
              height="56"
              rx="8"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="67"
              y="49"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="8.5"
              fontFamily="monospace"
            >
              CART
            </text>
            <rect
              x="141"
              y="18"
              width="78"
              height="56"
              rx="8"
              fill="#11151C"
              stroke="#13D8F8"
              strokeWidth="1.3"
            />
            <text
              x="180"
              y="49"
              textAnchor="middle"
              fill="#13D8F8"
              fontSize="8.5"
              fontFamily="monospace"
            >
              PAY
            </text>
            <rect
              x="254"
              y="18"
              width="78"
              height="56"
              rx="8"
              fill="#11151C"
              stroke="#1E2430"
            />
            <text
              x="293"
              y="49"
              textAnchor="middle"
              fill="#F5F7FA"
              fontSize="8.5"
              fontFamily="monospace"
            >
              DISPATCH
            </text>
            <motion.circle
              r="3.5"
              fill="#13D8F8"
              cy="46"
              animate={{ cx: [106, 141, 219, 254] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </svg>
    </div>
  );
}

function BentoTile({
  item,
  index,
  isFiltered,
}: {
  item: BentoServiceItem;
  index: number;
  isFiltered: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -300, y: -300 });
  const [isHovered, setIsHovered] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [4, -4]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 240,
    damping: 24,
  });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setMousePos({ x: px, y: py });
    normX.set(px / rect.width - 0.5);
    normY.set(py / rect.height - 0.5);
  }

  function handlePointerLeave() {
    setIsHovered(false);
    normX.set(0);
    normY.set(0);
  }

  const isWide = item.id === "ecommerce" && !isFiltered;

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07 }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
      }}
      onPointerMove={handlePointerMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={handlePointerLeave}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-surface/80 p-6 backdrop-blur-md transition-colors ${
        item.featured
          ? "glow-border border-line hover:border-accent/50"
          : "border-line/90 hover:border-accent/40"
      } ${isFiltered ? "md:col-span-6" : item.spanClass}`}
    >
      {/* Desktop cursor-following cyan border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px hidden rounded-2xl transition-opacity duration-300 lg:block"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, rgba(19, 216, 248, 0.55), transparent 48%)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />

      {/* Desktop cursor-following inner spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden rounded-2xl transition-opacity duration-300 lg:block"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, rgba(19, 216, 248, 0.07), transparent 60%)`,
        }}
      />

      <div
        className={`relative z-10 ${
          isWide ? "grid gap-6 md:grid-cols-12 md:items-center" : "space-y-4"
        }`}
      >
        <div className={isWide ? "space-y-3 md:col-span-6" : "space-y-3"}>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider ${
                item.track === "automation"
                  ? "border-accent/35 bg-accent/10 text-accent"
                  : "border-purple-400/35 bg-purple-400/10 text-purple-300"
              }`}
            >
              {item.badge}
            </span>
            <span className="font-mono text-[10px] text-muted">
              {item.blueprintTag}
            </span>
          </div>

          <h3 className="font-head text-xl font-bold text-text sm:text-2xl">
            {item.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
        </div>

        <div className={isWide ? "md:col-span-6" : ""}>
          <LiveBlueprint type={item.icon} tall={Boolean(item.featured)} />
        </div>
      </div>

      <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {item.deliverables.map((del) => (
            <span
              key={del}
              className="rounded-md border border-line bg-bg/85 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors group-hover:text-text/90"
            >
              {del}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="font-mono text-[11px] text-accent opacity-85 transition hover:opacity-100"
        >
          Scope this →
        </a>
      </div>
    </motion.article>
  );
}

function MarqueeTrack({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const animClass = reverse
    ? "animate-[marquee-reverse_36s_linear_infinite]"
    : "animate-[marquee_34s_linear_infinite]";

  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1}
          className={`flex shrink-0 ${animClass} items-center gap-3.5 pr-3.5 group-hover:[animation-play-state:paused]`}
        >
          {[...items, ...items].map((tool, i) => (
            <span
              key={`${tool}-${dup}-${i}`}
              className="rounded-lg border border-line bg-bg/85 px-4 py-2 font-mono text-xs text-text/90 transition-all hover:border-accent/60 hover:text-accent hover:shadow-[0_0_18px_-4px_rgba(19,216,248,0.4)]"
            >
              {tool}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Services() {
  const [filter, setFilter] = useState<"all" | ServiceTrack>("all");

  const visibleServices =
    filter === "all"
      ? BENTO_SERVICES
      : BENTO_SERVICES.filter((item) => item.track === filter);

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              What we do
            </p>
            <h2 className="mt-3 font-head text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
              Two sides of the same system.
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Autonomous workflows that remove manual work, paired with custom
              software built around how your business operates.
            </p>
          </motion.div>

          {/* Bento Track Filter */}
          <div className="inline-flex self-start rounded-xl border border-line bg-surface/80 p-1 font-mono text-xs backdrop-blur-md">
            {(
              [
                { id: "all", label: "All (8)" },
                { id: "automation", label: "01 // Automation" },
                { id: "development", label: "02 // Development" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    active
                      ? "bg-accent font-semibold text-accent-ink shadow-[0_0_16px_-4px_rgba(19,216,248,0.6)]"
                      : "text-muted hover:text-text"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {visibleServices.map((item, idx) => (
            <BentoTile
              key={item.id}
              item={item}
              index={idx}
              isFiltered={filter !== "all"}
            />
          ))}
        </div>
      </div>

      {/* Dual-Row Counter-Scrolling Tools & Stack Marquee */}
      <div className="mt-20 space-y-3 border-y border-line/70 bg-surface/40 py-6">
        <div className="mx-auto mb-3 max-w-6xl px-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Tools & technologies we build with
          </p>
        </div>
        <MarqueeTrack items={TOOLS_TOP} />
        <MarqueeTrack items={TOOLS_BOTTOM} reverse />
      </div>
    </section>
  );
}