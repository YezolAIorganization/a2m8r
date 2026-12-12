"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const DESKTOP_POINTER_QUERY = "(min-width: 1024px) and (pointer: fine)";

function subscribeMediaQuery(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMediaQuerySnapshot() {
  return window.matchMedia(DESKTOP_POINTER_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const isDesktopPointer = useSyncExternalStore(
    subscribeMediaQuery,
    getMediaQuerySnapshot,
    getServerSnapshot
  );

  const enabled = isDesktopPointer && !reduceMotion;

  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<"default" | "interactive">(
    "default"
  );
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const interactiveSelector =
      'a, button, input, textarea, select, label, [role="button"], [role="tab"]';

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest(interactiveSelector));
      setHoverState(isInteractive ? "interactive" : "default");
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setPressed(true);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setPressed(false);
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isInteractive = hoverState === "interactive";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
    >
      {/* Trailing Spring Reticle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isInteractive ? 46 : 30,
          height: isInteractive ? 46 : 30,
          scale: pressed ? 0.85 : 1,
          borderColor: isInteractive
            ? "rgba(19, 216, 248, 0.85)"
            : "rgba(19, 216, 248, 0.42)",
          backgroundColor: isInteractive
            ? "rgba(19, 216, 248, 0.1)"
            : "rgba(19, 216, 248, 0)",
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 rounded-full border shadow-[0_0_18px_-4px_rgba(19,216,248,0.45)]"
      />

      {/* Precision Center Dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 1.5 : isInteractive ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]"
      />
    </div>
  );
}