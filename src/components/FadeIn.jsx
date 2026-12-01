"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * FadeIn — lightweight scroll-reveal wrapper with optional staggered children.
 *
 * Usage:
 *   <FadeIn>
 *     <SomeSection />
 *   </FadeIn>
 *
 *   <FadeIn stagger>          // ← stagger direct children automatically
 *     <Card />
 *     <Card />
 *     <Card />
 *   </FadeIn>
 *
 * Props:
 *   delay       — base delay in seconds (default 0)
 *   y           — initial y offset in px (default 20)
 *   once        — only animate once (default true)
 *   as          — render tag (default "div")
 *   stagger     — if true, wraps children in staggered motion children (default false)
 *   staggerDelay — gap between each child in seconds (default 0.07)
 *   threshold   — intersection threshold (default 0.1)
 */
export function FadeIn({
  children,
  delay = 0,
  y = 20,
  once = true,
  as: Tag = "div",
  className = "",
  stagger = false,
  staggerDelay = 0.07,
  threshold = 0.1,
  ...rest
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  if (shouldReduce) {
    return (
      <Tag ref={ref} className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[Tag] ?? motion.div;

  // ── Stagger-children mode ──────────────────────────────────────────────
  if (stagger) {
    const childrenArray = Array.isArray(children) ? children : [children];
    return (
      <Tag ref={ref} className={className} {...rest}>
        {childrenArray.map((child, i) =>
          child ? (
            <motion.div
              key={i}
              initial={{ opacity: 0, y }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
              transition={{
                duration: 0.45,
                ease: "easeOut",
                delay: delay + i * staggerDelay,
              }}
            >
              {child}
            </motion.div>
          ) : null
        )}
      </Tag>
    );
  }

  // ── Normal mode (single wrapper) ───────────────────────────────────────
  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
