"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

// Set to false while testing if your Windows has animations switched off
const RESPECT_REDUCED_MOTION = false;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce =
    RESPECT_REDUCED_MOTION &&
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: true }}>
      {children}
    </ReactLenis>
  );
}