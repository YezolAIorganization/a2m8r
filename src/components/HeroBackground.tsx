"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HeroParticles = dynamic(() => import("./HeroParticles"), { ssr: false });

export default function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [showWebgl, setShowWebgl] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setShowWebgl(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    parent.addEventListener("pointermove", onMove);
    return () => parent.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {!showWebgl && <div className="hero-grid absolute inset-0" />}
      <div className="hero-glow hero-glow-a" />
      <div className="hero-glow hero-glow-b" />
      {showWebgl && <HeroParticles />}
      <div className="hero-spotlight absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}