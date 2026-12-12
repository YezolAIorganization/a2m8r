const TOOLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "n8n",
  "WhatsApp API",
  "OpenAI",
  "Zapier",
  "Node.js",
];

export default function Marquee() {
  const items = [...TOOLS, ...TOOLS];

  return (
    <section
      aria-label="Tools we work with"
      className="relative overflow-hidden border-b border-line/70 py-6"
    >
      <div className="marquee-mask">
        <ul className="marquee-track flex w-max items-center gap-10 font-mono text-xs tracking-widest text-muted uppercase">
          {items.map((tool, i) => (
            <li
              key={`${tool}-${i}`}
              aria-hidden={i >= TOOLS.length}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span>{tool}</span>
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}