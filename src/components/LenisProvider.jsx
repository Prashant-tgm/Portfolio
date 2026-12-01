"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";

const LenisContext = createContext({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(LenisContext);
}

/**
 * LenisProvider — delivers gentle desktop mouse-wheel damping ("Atelier glide")
 * while keeping mobile touch scrolling 100% native (`syncTouch: false`)
 * and automatically disabling itself when `prefers-reduced-motion: reduce` is active.
 */
export function LenisProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    const handleMotionChange = (event) => {
      if (event.matches) {
        window.cancelAnimationFrame(rafId);
        lenis.destroy();
        lenisRef.current = null;
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    const resolvedTarget =
      typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : target;
    if (!resolvedTarget) return;

    const offset = options.offset ?? -80;
    const lenis = lenisRef.current;

    if (lenis) {
      lenis.scrollTo(resolvedTarget, { offset, duration: 1.0, ...options });
      return;
    }

    const top = resolvedTarget.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
  }, []);

  return (
    <LenisContext.Provider value={{ scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
