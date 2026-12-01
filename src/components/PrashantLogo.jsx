"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

const PARTICLE_COUNT = 64;
const TRAIL_SPAN_RAD = 1.9;
const INITIAL_ANGLE = 0.85;

// Descending order (N-1 down to 0) so i=0 (comet head) paints on top of the trail.
const PARTICLE_META = Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
  const i = PARTICLE_COUNT - 1 - idx;
  const k = 1 - i / PARTICLE_COUNT;
  const angle = INITIAL_ANGLE - (i / PARTICLE_COUNT) * TRAIL_SPAN_RAD;
  const cx = (60 + 56 * Math.cos(angle)).toFixed(2);
  const cy = (60 + 17 * Math.sin(angle)).toFixed(2);
  const isBack = Number(cy) < 60;

  return {
    i,
    r: (0.35 + 2.0 * k * k).toFixed(2),
    opacity: (k * k * 0.95).toFixed(3),
    cx,
    cy,
    isBack,
  };
});

/**
 * PrashantLogo — Reusable animated brand mark adapted from Prashant Animated Logo.html.
 * Renders the folded-ribbon P monogram, depth-split tilted orbit ring with a 64-particle
 * requestAnimationFrame comet trail, Poppins wordmark with blinking cursor, and JetBrains Mono tagline.
 */
export function PrashantLogo({
  href = "/",
  variant = "full",
  period = 3600,
  className = "",
  onClick,
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");

  const pGradId = `${uid}-pGrad`;
  const pStemId = `${uid}-pStem`;
  const pSideId = `${uid}-pSide`;
  const pLowId = `${uid}-pLow`;
  const ringBackId = `${uid}-ringBack`;
  const ringFrontId = `${uid}-ringFront`;
  const glowId = `${uid}-glow`;

  const backRefs = useRef([]);
  const frontRefs = useRef([]);
  const touchTimerRef = useRef(null);
  const [isTouched, setIsTouched] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let running = false;
    let startTime = performance.now();

    const drawAngle = (angle) => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const a = angle - (i / PARTICLE_COUNT) * TRAIL_SPAN_RAD;
        const x = (60 + 56 * Math.cos(a)).toFixed(2);
        const y = 60 + 17 * Math.sin(a);
        const yStr = y.toFixed(2);
        const isBack = y < 60;

        const backEl = backRefs.current[i];
        const frontEl = frontRefs.current[i];

        if (backEl) {
          backEl.setAttribute("cx", x);
          backEl.setAttribute("cy", yStr);
          backEl.style.display = isBack ? "" : "none";
        }
        if (frontEl) {
          frontEl.setAttribute("cx", x);
          frontEl.setAttribute("cy", yStr);
          frontEl.style.display = isBack ? "none" : "";
        }
      }
    };

    const tick = (now) => {
      if (!running) return;
      const angle = ((now - startTime) / period) * Math.PI * 2 + INITIAL_ANGLE;
      drawAngle(angle);
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrbit = () => {
      if (running) return;
      running = true;
      startTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopOrbit = () => {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      drawAngle(INITIAL_ANGLE);
    };

    if (motionQuery.matches) {
      drawAngle(INITIAL_ANGLE);
    } else {
      startOrbit();
    }

    const handleMotionChange = (event) => {
      if (event.matches) {
        stopOrbit();
      } else {
        startOrbit();
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [period]);

  useEffect(() => {
    return () => {
      if (touchTimerRef.current) {
        window.clearTimeout(touchTimerRef.current);
      }
    };
  }, []);

  const handleTouchStart = () => {
    if (touchTimerRef.current) {
      window.clearTimeout(touchTimerRef.current);
    }
    setIsTouched(true);
    touchTimerRef.current = window.setTimeout(() => {
      setIsTouched(false);
    }, 550);
  };

  const handleKeyDown = (event) => {
    if (!href && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      setIsTouched((prev) => !prev);
    }
  };

  const showTagline = variant !== "compact";
  const classes = `p-logo ${isTouched ? "is-on" : ""} ${className}`.trim();

  const content = (
    <>
      <svg className="p-mark" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id={pGradId} x1="0" y1="0" x2="1" y2="1">
            <stop className="s1" offset="0" />
            <stop className="s2" offset=".55" />
            <stop className="s3" offset="1" />
          </linearGradient>
          <linearGradient id={pStemId} x1="0" y1="0" x2="0.3" y2="1">
            <stop className="s2" offset="0" />
            <stop className="s3" offset="1" />
          </linearGradient>
          <linearGradient id={pSideId} x1="0" y1="0" x2="1" y2="1">
            <stop className="s2" offset="0" />
            <stop className="s3" offset="1" />
          </linearGradient>
          <linearGradient id={pLowId} x1="1" y1="0" x2="0" y2="1">
            <stop className="s3" offset="0" />
            <stop className="s2" offset="1" />
          </linearGradient>
          <clipPath id={ringBackId} clipPathUnits="userSpaceOnUse">
            <rect x="-20" y="-20" width="160" height="80" />
          </clipPath>
          <clipPath id={ringFrontId} clipPathUnits="userSpaceOnUse">
            <rect x="-20" y="60" width="160" height="80" />
          </clipPath>
          <filter id={glowId} x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="1.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ring back half (passes behind the P monogram) */}
        <g transform="rotate(-24 60 60)">
          <ellipse
            cx="60"
            cy="60"
            rx="56"
            ry="17"
            fill="none"
            stroke="currentColor"
            strokeWidth=".6"
            opacity=".22"
            clipPath={`url(#${ringBackId})`}
          />
          <g className="trail-back">
            {PARTICLE_META.map(({ i, r, opacity, cx, cy, isBack }) => (
              <circle
                key={`b-${i}`}
                ref={(el) => {
                  backRefs.current[i] = el;
                }}
                cx={cx}
                cy={cy}
                r={r}
                opacity={opacity}
                fill={i === 0 ? undefined : "currentColor"}
                filter={i === 0 ? `url(#${glowId})` : undefined}
                style={{
                  display: isBack ? undefined : "none",
                  ...(i === 0 ? { fill: "var(--c-ring-head, currentColor)" } : {}),
                }}
              />
            ))}
          </g>
        </g>

        {/* Folded-ribbon P monogram */}
        <g strokeLinejoin="round">
          <polygon fill={`url(#${pStemId})`} points="28,26.9 54.2,39.5 54.2,91.6 28.4,105.3" />
          <polygon fill={`url(#${pGradId})`} points="28,26.9 51.9,14 93.4,36.2 75,52.1 54.2,39.5" />
          <polygon fill={`url(#${pSideId})`} points="93.4,36.2 93.4,61 75,52.1" />
          <polygon fill={`url(#${pLowId})`} points="54.2,65 75,52.1 93.4,61 54.2,83.8" />
          <path
            d="M28 26.9 L54.2 39.5 M75 52.1 L93.4 61"
            stroke="#fff"
            strokeOpacity=".28"
            strokeWidth=".6"
            fill="none"
          />
        </g>

        {/* Ring front half (passes in front of the P monogram) */}
        <g transform="rotate(-24 60 60)">
          <ellipse
            cx="60"
            cy="60"
            rx="56"
            ry="17"
            fill="none"
            stroke="currentColor"
            strokeWidth=".6"
            opacity=".22"
            clipPath={`url(#${ringFrontId})`}
          />
          <g className="trail-front">
            {PARTICLE_META.map(({ i, r, opacity, cx, cy, isBack }) => (
              <circle
                key={`f-${i}`}
                ref={(el) => {
                  frontRefs.current[i] = el;
                }}
                cx={cx}
                cy={cy}
                r={r}
                opacity={opacity}
                fill={i === 0 ? undefined : "currentColor"}
                filter={i === 0 ? `url(#${glowId})` : undefined}
                style={{
                  display: isBack ? "none" : undefined,
                  ...(i === 0 ? { fill: "var(--c-ring-head, currentColor)" } : {}),
                }}
              />
            ))}
          </g>
        </g>
      </svg>

      <span className="p-divider" aria-hidden="true" />

      <span className="p-text">
        <span className="p-name">
          Prashant
          <span className="p-caret" aria-hidden="true" />
        </span>
        {showTagline && (
          <span className="p-sub">
            <i aria-hidden="true">&lt;/&gt;</i>Software Engineer
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        onTouchStart={handleTouchStart}
        aria-label="Prashant, Software Engineer — Home"
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <div
      role="img"
      tabIndex={0}
      onTouchStart={handleTouchStart}
      onKeyDown={handleKeyDown}
      aria-label="Prashant, Software Engineer"
      className={classes}
    >
      {content}
    </div>
  );
}
