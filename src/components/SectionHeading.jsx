"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * SectionHeading — consistent section header with optional scroll-triggered entrance.
 * Keeps existing `<SectionHeading title="..." subtitle="..." />` API 100% intact.
 *
 * Props:
 *   eyebrow   — small mono field-note label (e.g. "03 // SELECTED WORK")
 *   title     — main heading content (string or JSX)
 *   subtitle  — optional supporting description sentence
 *   as        — heading tag (default "h2")
 *   animate   — enable scroll-triggered staggered entrance (default true)
 *   className — extra classes passed to wrapper div
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as: Tag = "h2",
  animate = true,
  className = "",
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (!animate || shouldReduce) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate, shouldReduce]);

  const shouldAnimate = animate && !shouldReduce;

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09 } },
  };

  if (!shouldAnimate) {
    return (
      <div className={`space-y-2.5 ${className}`}>
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
            {eyebrow}
          </p>
        )}
        <Tag className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          {title}
        </Tag>
        {subtitle && (
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`space-y-2.5 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "show" : "hidden"}
    >
      {eyebrow && (
        <motion.p
          variants={itemVariants}
          className="font-mono text-xs uppercase tracking-[0.16em] text-brand"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.div variants={itemVariants}>
        <Tag className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          {title}
        </Tag>
      </motion.div>
      {subtitle && (
        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-base leading-relaxed text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
