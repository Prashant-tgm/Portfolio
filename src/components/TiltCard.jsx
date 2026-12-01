"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

/**
 * TiltCard — lightweight Motion-powered 3D perspective tilt wrapper (Aceternity 3D Card spirit).
 * GPU-composited (`rotateX`/`rotateY` capped at ±4deg). Disabled on touch devices & reduced motion.
 */
export function TiltCard({ children, className = "", maxTilt = 4 }) {
  const cardRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });
  const sheen = useMotionTemplate`radial-gradient(360px circle at ${glowX}% ${glowY}%, color-mix(in srgb, var(--brand) 10%, transparent), transparent 65%)`;

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const syncPointer = () => setFinePointer(mq.matches);
    syncPointer();
    mq.addEventListener("change", syncPointer);
    return () => mq.removeEventListener("change", syncPointer);
  }, []);

  const enabled = !shouldReduce && finePointer;

  const handlePointerMove = (event) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - py) * (maxTilt * 2));
    rawRotateY.set((px - 0.5) * (maxTilt * 2));
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`group relative ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {children}
      </motion.div>
    </div>
  );
}
