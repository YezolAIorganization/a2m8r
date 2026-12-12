"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

type A2m8rLogoMarkProps = {
  className?: string;
  size?: number;
  animateOnMount?: boolean;
};

/**
 * Vectorized a2m8r geometric monogram:
 * - White angled A peak + bottom right foot bar
 * - Sweeping cyan "2" swoosh
 * Features a smooth stroke-guided draw-on reveal that settles into crisp vector fills.
 */
export default function A2m8rLogoMark({
  className = "",
  size = 34,
  animateOnMount = true,
}: A2m8rLogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animateOnMount && !reduceMotion;

  const height = Math.round((size * 68) / 112);

  return (
    <motion.svg
      width={size}
      height={height}
      viewBox="0 0 112 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
      whileHover={reduceMotion ? undefined : { scale: 1.05 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
    >
      <defs>
        {/* Exact clip paths matching the tapered a2m8r geometry */}
        <clipPath id={`a-peak-clip-${uid}`}>
          <path d="M12 56 L44 12 L59 31 L48 31 L44 25 L23 56 Z" />
        </clipPath>

        <clipPath id={`a-foot-clip-${uid}`}>
          <path d="M58 47 H85 L95 56 H68 Z" />
        </clipPath>

        <clipPath id={`two-swoosh-clip-${uid}`}>
          <path d="M55 24 C63 11, 88 9, 91 23 C94 35, 76 41, 56 44 C44 46, 37 51, 32 57 C41 43, 56 38, 72 34 C81 32, 83 25, 79 21 C74 16, 62 19, 58 26 Z" />
        </clipPath>
      </defs>

      {/* 1. White "A" Apex Draw-On Reveal */}
      <g clipPath={`url(#a-peak-clip-${uid})`}>
        <motion.path
          d="M16 56 L44 17 L55 32"
          stroke="#FFFFFF"
          strokeWidth="16"
          strokeLinecap="square"
          strokeLinejoin="miter"
          initial={{ pathLength: shouldAnimate ? 0 : 1 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      </g>

      {/* 2. White Bottom-Right "A" Foot Bar Draw-On Reveal */}
      <g clipPath={`url(#a-foot-clip-${uid})`}>
        <motion.path
          d="M57 51.5 L96 51.5"
          stroke="#FFFFFF"
          strokeWidth="14"
          strokeLinecap="square"
          initial={{ pathLength: shouldAnimate ? 0 : 1 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 0.32,
            delay: shouldAnimate ? 0.32 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </g>

      {/* 3. Sweeping Cyan "2" Swoosh Draw-On Reveal */}
      <g clipPath={`url(#two-swoosh-clip-${uid})`}>
        <motion.path
          d="M56 25 C65 13, 87 13, 86 24 C85 34, 68 38, 52 42 C42 44.5, 36 50, 32 57"
          stroke="#13D8F8"
          strokeWidth="18"
          strokeLinecap="round"
          initial={{ pathLength: shouldAnimate ? 0 : 1 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 0.65,
            delay: shouldAnimate ? 0.22 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </g>
    </motion.svg>
  );
}