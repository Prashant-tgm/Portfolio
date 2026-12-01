import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn } from "@/components/FadeIn";
import { Badge } from "@/components/ui/badge";
import { getPublishedProjects, getSkillGroups } from "@/lib/data";

const FACTUAL_CAPABILITY_PILLARS = [
  {
    index: "01",
    title: "Applied AI & Computer Vision",
    description:
      "Designing visual understanding, semantic retrieval, and recommendation workflows around real user discovery needs.",
    projectSlug: "eventlens",
    projectTitle: "EventLens",
  },
  {
    index: "02",
    title: "Data & Quantitative Modelling",
    description:
      "Building reproducible pipelines to explore NIFTY-50 market signals and evaluate statistical hypotheses honestly.",
    projectSlug: "nifty50-investment-intelligence",
    projectTitle: "NIFTY-50 Market Intelligence",
  },
  {
    index: "03",
    title: "Product & Software Engineering",
    description:
      "Shipping accessible full-stack prototypes tailored to real supply-chain affordability and clear workflows.",
    projectSlug: "frugal-agrokart",
    projectTitle: "Frugal Agrokart",
  },
  {
    index: "04",
    title: "Kinematic Analysis & Optimization",
    description:
      "Applying mathematical modelling and Ackermann parametric tuning to reduce tyre scrub and improve vehicle handling.",
    projectSlug: "steering-geometry-optimization",
    projectTitle: "Steering Geometry Optimization",
  },
];

export function HomeCraftSection() {
  const populatedGroups = getSkillGroups();
  const projects = getPublishedProjects();
  const projectMap = Object.fromEntries(projects.map((p) => [p.slug, p.title]));

  const hasSkills = populatedGroups.some((g) => g.skills && g.skills.length > 0);

  return (
    <section
      id="craft"
      className="border-t border-border bg-surface-band py-20 md:py-24"
    >
      <Container>
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="04 // HOW I BUILD"
              title={
                <>
                  Capabilities backed by{" "}
                  <span className="font-serif font-normal italic text-brand">
                    real projects
                  </span>
                </>
              }
              subtitle="No arbitrary percentage bars — every focus area connects directly to verifiable work inside the portfolio."
            />

            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand/50 hover:text-brand"
            >
              Go inside Skills Matrix
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {hasSkills ? (
            /* ── Skill-group grid with clickable project-linked badges ── */
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {populatedGroups
                .filter((g) => g.skills && g.skills.length > 0)
                .slice(0, 6)
                .map((group, gi) => (
                  <div
                    key={group.title}
                    className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/30"
                  >
                    {/* Group label row */}
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-brand">
                        {String(gi + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">
                        {group.title}
                      </h3>
                    </div>

                    {/* Skill badges */}
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => {
                        const label = skill.name ?? skill;
                        const slug = skill.evidenceProjects?.[0];
                        return slug && projectMap[slug] ? (
                          <Link key={label} href={`/projects/${slug}`}>
                            <Badge
                              variant="secondary"
                              className="font-mono text-xs transition-colors hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
                            >
                              {label}
                            </Badge>
                          </Link>
                        ) : (
                          <Badge
                            key={label}
                            variant="secondary"
                            className="font-mono text-xs"
                          >
                            {label}
                          </Badge>
                        );
                      })}
                    </div>

                    {/* Footer — links to first evidence project */}
                    {(() => {
                      const firstSlug = group.skills.find(
                        (s) => s.evidenceProjects?.[0]
                      )?.evidenceProjects?.[0];
                      return firstSlug && projectMap[firstSlug] ? (
                        <div className="mt-auto border-t border-border/70 pt-3.5">
                          <Link
                            href={`/projects/${firstSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-brand"
                          >
                            See in project
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      ) : null;
                    })()}
                  </div>
                ))}
            </div>
          ) : (
            /* ── Fallback: factual capability pillars ── */
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {FACTUAL_CAPABILITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/40"
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs font-semibold text-brand">
                      {pillar.index}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/70 pt-3.5 text-xs">
                    <span className="font-mono text-muted-foreground">
                      Project evidence:
                    </span>
                    <Link
                      href={`/projects/${pillar.projectSlug}`}
                      className="inline-flex items-center gap-1 font-medium text-brand transition-colors hover:text-brand-hover"
                    >
                      {pillar.projectTitle}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </FadeIn>
      </Container>
    </section>
  );
}
