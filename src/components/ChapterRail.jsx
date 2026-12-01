"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useSmoothScroll } from "@/components/LenisProvider";

export const HOME_CHAPTERS = [
  { id: "hero", num: "01", label: "Overview" },
  { id: "story", num: "02", label: "Person" },
  { id: "work", num: "03", label: "Work" },
  { id: "craft", num: "04", label: "Craft" },
  { id: "journey", num: "05", label: "Journey" },
  { id: "connect", num: "06", label: "Connect" },
];

/**
 * ChapterRail — quiet floating chapter index shown on wide desktop viewports (>= 1400px)
 * where dedicated side gutter exists beyond the 1200px content container.
 */
export function ChapterRail() {
  const [activeId, setActiveId] = useState("hero");
  const shouldReduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const sections = HOME_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    // Track which sections are currently intersecting and pick the topmost one.
    // Using a Map so we can compare multiple concurrent entries cleanly.
    const intersecting = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            intersecting.delete(entry.target.id);
          }
        });

        if (intersecting.size > 0) {
          // Among all currently intersecting sections, activate the one
          // whose top edge is closest to (but still above) the viewport center.
          const viewportMid = window.innerHeight * 0.4;
          let best = null;
          let bestDist = Infinity;
          intersecting.forEach((top, id) => {
            const dist = Math.abs(top - viewportMid);
            if (dist < bestDist) {
              bestDist = dist;
              best = id;
            }
          });
          if (best) setActiveId(best);
        }
      },
      {
        // Trigger when the section's top edge passes 15% from viewport top.
        // "-65% 0px" on bottom means we stop caring once the section is mostly
        // scrolled past — prevents overshooting to the next chapter.
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page chapters"
      className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 min-[1400px]:flex"
    >
      {HOME_CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollTo(chapter.id)}
            aria-current={isActive ? "location" : undefined}
            className="group relative flex items-center gap-2 rounded-full px-2.5 py-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isActive && !shouldReduce && (
              <motion.span
                layoutId="chapter-rail-indicator"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-0 rounded-full border border-border bg-card shadow-xs"
              />
            )}
            {isActive && shouldReduce && (
              <span className="absolute inset-0 rounded-full border border-border bg-card shadow-xs" />
            )}

            <span
              className={`relative z-10 font-mono text-[11px] transition-colors ${
                isActive
                  ? "font-semibold text-brand"
                  : "text-muted-foreground group-hover:text-foreground"
              }`}
            >
              {chapter.num}
            </span>
            <span
              className={`relative z-10 text-xs transition-all duration-200 ${
                isActive
                  ? "font-medium text-foreground opacity-100"
                  : "text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {chapter.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
