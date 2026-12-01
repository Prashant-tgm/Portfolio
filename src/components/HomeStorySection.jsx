"use client";

import Link from "next/link";
import { ArrowRight, Compass, GraduationCap, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn } from "@/components/FadeIn";
import { isPlaceholder, stripPlaceholders } from "@/lib/format";

const ENGINEERING_HABITS = [
  {
    icon: Compass,
    title: "First-Principles Clarity",
    detail: "Break physical or software systems down to clear models before writing abstractions.",
  },
  {
    icon: Layers,
    title: "End-to-End Execution",
    detail: "Move cleanly from raw problem framing to tested, interactive software people can use.",
  },
  {
    icon: Sparkles,
    title: "Honest Measurement",
    detail: "Verify every claim against real constraints, data quality, and edge-case limitations.",
  },
];

export function HomeStorySection({ profile }) {
  const { education = {} } = profile;
  const cleanAbout = stripPlaceholders(profile.about);

  const hasInstitution = !isPlaceholder(education.institution);
  const hasProgram = !isPlaceholder(education.program);
  const hasDates = !isPlaceholder(education.dates);

  return (
    <section
      id="story"
      className="border-t border-border bg-surface-band py-20 md:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="02 // THE PERSON"
          title={
            <>
              Mechanical intuition meets{" "}
              <span className="font-serif font-normal italic text-brand">
                applied software
              </span>
            </>
          }
          subtitle="Why studying Mechanical Engineering shapes how I build intelligent applications and dependable tools."
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Education card + habits */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {(hasInstitution || hasProgram) && (
              <FadeIn delay={0.08}>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
                  <div className="flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-brand">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Academic Foundation
                      </span>
                      {hasProgram && (
                        <h3 className="text-base font-semibold text-foreground">
                          B.Tech in {education.program}
                        </h3>
                      )}
                      {hasInstitution && (
                        <p className="text-sm text-foreground/85">
                          {education.institution}
                          {hasDates ? ` · ${education.dates}` : ""}
                        </p>
                      )}
                      {!isPlaceholder(education.summary) && (
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {education.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            )}

            <div className="flex flex-col gap-3">
              {ENGINEERING_HABITS.map(({ icon: Icon, title, detail }, i) => (
                <FadeIn key={title} delay={0.14 + i * 0.08}>
                  <div className="flex items-start gap-3 rounded-xl border border-border bg-card/75 px-4 py-3.5">
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">
                        {title}
                      </span>
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        {detail}
                      </span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right column: Story prose */}
          <FadeIn delay={0.12} className="lg:col-span-7">
            <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 h-full">
              {cleanAbout && (
                <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                  {cleanAbout}
                </p>
              )}

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Across projects spanning computer vision event discovery, parametric steering geometry kinematics, quantitative market intelligence, and frugal rural supply-chain software, I focus on narrowing the distance between mathematical ideas and real people using them.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 mt-auto">
                <span className="font-mono text-xs text-muted-foreground">
                  Want the fuller background &amp; story?
                </span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-brand hover:text-brand-foreground"
                >
                  Go inside About
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
