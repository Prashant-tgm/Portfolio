"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  FileText,
  MessageSquare,
} from "lucide-react";
import { Container } from "@/components/Container";
import { TiltCard } from "@/components/TiltCard";
import { useSmoothScroll } from "@/components/LenisProvider";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/icons/BrandIcons";
import { getInitials, isPlaceholder } from "@/lib/format";

const HERO_LENSES = [
  {
    id: "ai-vision",
    label: "AI & Vision",
    projectTitle: "EventLens",
    summary:
      "Computer vision, semantic search & personalized event discovery pipelines.",
    href: "/projects/eventlens",
  },
  {
    id: "software",
    label: "Software & Product",
    projectTitle: "Frugal Agrokart",
    summary:
      "Cost-conscious agricultural commerce prototype built for rural supply accessibility.",
    href: "/projects/frugal-agrokart",
  },
  {
    id: "kinematics",
    label: "Kinematics & Modeling",
    projectTitle: "Steering Geometry",
    summary:
      "Parametric Ackermann kinematic model and optimization to reduce tyre scrub.",
    href: "/projects/steering-geometry-optimization",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export function HeroSection({
  profile,
  profileImage = null,
  resumePath = null,
}) {
  const shouldReduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const [activeLensId, setActiveLensId] = useState(HERO_LENSES[0].id);
  const [copied, setCopied] = useState(false);

  const activeLens =
    HERO_LENSES.find((lens) => lens.id === activeLensId) ?? HERO_LENSES[0];

  const motionContainerProps = shouldReduce
    ? {}
    : { variants: containerVariants, initial: "hidden", animate: "show" };

  const motionItemProps = shouldReduce ? {} : { variants: itemVariants };

  const handleCopyEmail = async () => {
    if (isPlaceholder(profile?.email) || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const hasEducation =
    !isPlaceholder(profile?.education?.institution) ||
    !isPlaceholder(profile?.education?.program);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-background"
    >
      {/* Subtle architectural dot backdrop fading smoothly toward bottom */}
      <div
        aria-hidden="true"
        className="atelier-grid pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,black_30%,transparent_92%)] opacity-80"
      />

      <Container className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between py-10 md:py-14 lg:py-16">
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Left Column: Editorial Introduction & Focus Switcher ───────── */}
          <motion.div
            className="flex flex-col gap-5 lg:col-span-7"
            {...motionContainerProps}
          >
            {/* Status badge
            <motion.div {...motionItemProps} className="w-fit">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-muted-foreground shadow-2xs">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!shouldReduce && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                </span>
                <span>
                  {profile.name}
                  {hasEducation &&
                    ` · ${profile.education.institution} '${
                      profile.education.dates?.split("-").pop()?.slice(-2) || "28"
                    }`}
                </span>
              </div>
            </motion.div> */}

            {/* Mixed Geist + Instrument Serif italic display headline */}
            <motion.div className="space-y-3" {...motionItemProps}>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Building{" "}
                <span className="font-serif font-normal italic text-brand">
                  practical
                </span>{" "}
                AI systems and software{" "}
                <span className="font-serif font-normal italic text-brand">
                  that work.
                </span>
              </h1>
              {!isPlaceholder(profile?.headline) && (
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground sm:text-sm">
                  {profile.headline}
                </p>
              )}
            </motion.div>

            {/* Concise human narrative */}
            {!isPlaceholder(profile?.intro) && (
              <motion.p
                className="max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                {...motionItemProps}
              >
                {profile.intro}
              </motion.p>
            )}

            {/* Interactive 3-Lens Focus Switcher (Motion Primitives shared layoutId pill) */}
            {/* <motion.div
              className="mt-1 rounded-2xl border border-border bg-card/90 p-3.5 shadow-2xs"
              {...motionItemProps}
            >
              <div
                role="tablist"
                aria-label="Engineering focus areas"
                className="flex flex-wrap gap-1.5"
              >
                {HERO_LENSES.map((lens) => {
                  const selected = lens.id === activeLens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveLensId(lens.id)}
                      className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        selected
                          ? "font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {selected && !shouldReduce && (
                        <motion.span
                          layoutId="hero-lens-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg border border-border bg-muted"
                        />
                      )}
                      {selected && shouldReduce && (
                        <span className="absolute inset-0 rounded-lg border border-border bg-muted" />
                      )}
                      <span className="relative z-10">{lens.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[42px] border-t border-border/70 pt-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLens.id}
                    initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {activeLens.projectTitle}:
                      </span>{" "}
                      {activeLens.summary}
                    </p>
                    <Link
                      href={activeLens.href}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-brand transition-colors hover:text-brand-hover"
                    >
                      Go inside <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div> */}

            {/* Primary CTA Hierarchy + Utility Links */}
            <motion.div
              className="flex flex-wrap items-center gap-3 pt-1"
              {...motionItemProps}
            >
              <button
                type="button"
                onClick={() => scrollTo("work")}
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore Selected Work
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("connect")}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageSquare className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Start a Conversation
              </button>

              {!isPlaceholder(resumePath) && (
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Resume
                </a>
              )}

              <div className="flex items-center gap-1 sm:ml-1">
                {!isPlaceholder(profile?.socialLinks?.github) && (
                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                )}
                {!isPlaceholder(profile?.socialLinks?.linkedin) && (
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                )}
                {/* {!isPlaceholder(profile?.socialLinks?.instagram) && (
                  <a
                    href={profile.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                )} */}
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right Column: Tactile Builder Identity Card (Aceternity Tilt spirit) ── */}
          <motion.div
            className="lg:col-span-5"
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          >
            <TiltCard maxTilt={4}>
              <div className="mx-auto max-w-[390px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:max-w-none">
                {/* Portrait frame */}
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-muted">
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt={`Portrait of ${profile.name}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 440px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface-band">
                      <div className="flex size-20 items-center justify-center rounded-full bg-brand font-sans text-2xl font-bold text-brand-foreground">
                        {getInitials(profile.name)}
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {profile.name}
                      </span>
                    </div>
                  )}

                  {/* Field badge inside frame
                  <div className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-black/55 px-3 py-1 font-mono text-[11px] tracking-wider text-white backdrop-blur-md">
                    //01 //BUILDER PROFILE
                  </div> */}
                </div>

                {/* Card telemetry strip */}
                <div className="flex flex-col gap-3 border-t border-border bg-card p-4 sm:p-5">
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand"
                    />
                    <p className="text-xs font-medium leading-relaxed text-foreground sm:text-sm">
                      Currently building AI systems &amp; software · Open to AI/ML &amp; SWE internships
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
                    <span>
                      {profile?.education?.program || "Mechanical Engineering"} ·{" "}
                      {profile?.education?.institution || "IIT Roorkee"}
                    </span>

                    {!isPlaceholder(profile?.email) && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/60 px-2 py-1 text-[11px] text-foreground transition-colors hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Bottom subtle chapter scroll cue */}
        <div className="mt-8 flex items-center justify-between border-t border-border/80 pt-4 font-mono text-xs text-muted-foreground">
          <button
            type="button"
            onClick={() => scrollTo("story")}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            <span>01 / Scroll through the chapters</span>
            <ArrowDown
              className={`h-3.5 w-3.5 ${shouldReduce ? "" : "animate-bounce"}`}
              aria-hidden="true"
            />
          </button>
          {/* <span className="hidden sm:inline">
            Press <kbd className="rounded border border-border bg-muted px-1 py-0.5 text-[10px]">⌘K</kbd> anytime to jump
          </span> */}
        </div>
      </Container>
    </section>
  );
}
