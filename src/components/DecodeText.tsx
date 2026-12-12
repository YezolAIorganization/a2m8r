"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const GLYPHS = "01/#$%&*<>[]+=-";

type DecodeTextProps = {
  text: string;
  className?: string;
  delay?: number;
  durationMs?: number;
  replayOnHover?: boolean;
};

export default function DecodeText({
  text,
  className = "",
  delay = 0,
  durationMs = 650,
  replayOnHover = true,
}: DecodeTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(spanRef, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const runDecode = useCallback(
    (startDelaySec = 0) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);

      if (reduceMotion) {
        rafRef.current = requestAnimationFrame(() => setDisplay(text));
        return;
      }

      const startAnimation = () => {
        const start = performance.now();
        const len = text.length;

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          const lockedCount = Math.floor(progress * len);

          let out = "";
          for (let i = 0; i < len; i++) {
            const ch = text[i];
            if (ch === " " || ch === "·" || ch === "/") {
              out += ch;
            } else if (i < lockedCount) {
              out += ch;
            } else {
              out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            }
          }

          setDisplay(out);

          if (progress < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            setDisplay(text);
          }
        };

        rafRef.current = requestAnimationFrame(tick);
      };

      if (startDelaySec > 0) {
        timeoutRef.current = window.setTimeout(
          startAnimation,
          startDelaySec * 1000
        );
      } else {
        startAnimation();
      }
    },
    [text, durationMs, reduceMotion]
  );

  useEffect(() => {
    if (inView) {
      runDecode(delay);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [inView, delay, runDecode]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={replayOnHover ? () => runDecode(0) : undefined}
      className={className}
    >
      {display}
    </span>
  );
}