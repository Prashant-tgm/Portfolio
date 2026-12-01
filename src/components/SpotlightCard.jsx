"use client";

import { useMotionTemplate, useMotionValue, useReducedMotion, motion } from "motion/react";

/**
 * SpotlightCard — cursor-tracking radial border & surface glow inspired by Aceternity/Brittany Chiang.
 * Falls back cleanly to static hover styling under reduced motion or touch.
 */
export function SpotlightCard({ children, className = "" }) {
  const shouldReduce = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const background = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--brand) 9%, transparent), transparent 72%)`;

  const handleMouseMove = (event) => {
    if (shouldReduce) return;
    const { currentTarget, clientX, clientY } = event;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-brand/40 ${className}`}
    >
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
