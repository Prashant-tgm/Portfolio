const DEFAULT_ITEMS = [
  "Applied AI & Computer Vision",
  "IIT Roorkee · Mechanical Engineering '28",
  "Predictive Market Modelling",
  "End-to-End Software Systems",
  "Kinematic Optimization",
  "Competitive Programming & Problem Solving",
];

/**
 * MarqueeRibbon — calm, pure-CSS Magic UI-inspired discipline ribbon.
 * Pauses cleanly on hover and renders a static wrap list when `prefers-reduced-motion` is set.
 */
export function MarqueeRibbon({ items = DEFAULT_ITEMS }) {
  const renderItems = (keyPrefix) =>
    items.map((text, idx) => (
      <span
        key={`${keyPrefix}-${idx}`}
        className="inline-flex shrink-0 items-center gap-3 font-mono text-xs tracking-wide text-muted-foreground"
      >
        <span className="h-1 w-1 rounded-full bg-brand/70" aria-hidden="true" />
        <span>{text}</span>
      </span>
    ));

  return (
    <div
      aria-label="Focus areas"
      className="group relative overflow-hidden border-y border-border bg-surface-band/65 py-3.5"
    >
      {/* Left/Right soft edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20"
      />

      {/* Animated marquee row (hidden when reduced-motion is preferred) */}
      <div className="flex [--gap:2rem] gap-(--gap) motion-reduce:hidden">
        <div className="flex shrink-0 items-center gap-(--gap) animate-marquee group-hover:[animation-play-state:paused]">
          {renderItems("a")}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-(--gap) animate-marquee group-hover:[animation-play-state:paused]"
        >
          {renderItems("b")}
        </div>
      </div>

      {/* Reduced-motion accessible static strip */}
      <div className="hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 motion-reduce:flex">
        {renderItems("static")}
      </div>
    </div>
  );
}
