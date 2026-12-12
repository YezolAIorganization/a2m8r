"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`glass-panel spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}

export function ArchitecturalDivider({ label }: { label?: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-6xl items-center gap-3 px-5"
    >
      <span className="font-mono text-xs text-accent/60 select-none">+</span>
      <div className="h-px flex-1 bg-gradient-to-r from-line via-accent/25 to-line" />
      {label && (
        <span className="font-mono text-[10px] tracking-[0.22em] text-muted/70 uppercase select-none">
          {label}
        </span>
      )}
      <div className="h-px flex-1 bg-gradient-to-r from-line via-accent/25 to-line" />
      <span className="font-mono text-xs text-accent/60 select-none">+</span>
    </div>
  );
}