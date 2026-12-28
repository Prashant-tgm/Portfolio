import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TiltCard } from "@/components/TiltCard";
import { FadeIn } from "@/components/FadeIn";
import { Badge } from "@/components/ui/badge";
import { isPlaceholder, stripPlaceholders } from "@/lib/format";

const STATUS_LABELS = {
  completed: "Completed",
  "in-progress": "In Progress",
  archived: "Archived",
};

const ORDER_PRIORITY = [
  "eventlens",
  "steering-geometry-optimization",
  "frugal-agrokart",
  "nifty50-investment-intelligence",
];

function orderWorkProjects(projects) {
  const rank = (slug) => {
    const idx = ORDER_PRIORITY.indexOf(slug);
    return idx === -1 ? 99 : idx;
  };
  return [...projects].sort((a, b) => rank(a.slug) - rank(b.slug));
}

function cleanProjectText(project) {
  if (!isPlaceholder(project.shortDescription)) {
    return stripPlaceholders(project.shortDescription);
  }
  return stripPlaceholders(project.description || "");
}

function TechTagList({ technologies = [], max = 3 }) {
  if (!Array.isArray(technologies) || technologies.length === 0) return null;
  const visible = technologies.slice(0, max);
  const extraCount = technologies.length - visible.length;

  return (
    <div className="flex flex-col gap-2 pt-1">
      <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
        Tech Stack
      </span>
      <div className="flex flex-wrap gap-1.5">
        {visible.map((tech) => (
          <Badge key={tech} variant="secondary" className="font-mono text-xs">
            {tech}
          </Badge>
        ))}
        {extraCount > 0 && (
          <Badge variant="secondary" className="font-mono text-xs">
            +{extraCount}
          </Badge>
        )}
      </div>
    </div>
  );
}

export function HomeWorkSection({ featuredProjects = [] }) {
  if (featuredProjects.length === 0) return null;

  const ordered = orderWorkProjects(featuredProjects);
  const flagship = ordered[0];
  const secondaryVisual = ordered[1];
  const remainingPair = ordered.slice(2);

  return (
    <section id="work" className="border-t border-border bg-background py-20 md:py-24">
      <Container>
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title={
                <>
                  Proof built through{" "}
                  <span className="font-serif font-normal italic text-brand">
                    working systems
                  </span>
                </>
              }
              subtitle="Start with the flagship project summary below, then step inside any case study for technical design details."
            />

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand/50 hover:text-brand"
            >
              Browse all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-6">

            {/* ── #1 Flagship Spotlight (Autonomous Pick: EventLens) ── */}
            {flagship && (
              <SpotlightCard className="shadow-xs">
                <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                  <div className="flex flex-col gap-4 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-brand">
                        01 / FLAGSHIP SPOTLIGHT
                      </span>
                      {flagship.category && (
                        <Badge variant="secondary" className="font-mono text-xs">
                          {flagship.category}
                        </Badge>
                      )}
                      {flagship.status && (
                        <Badge variant="outline" className="font-mono text-[11px]">
                          {STATUS_LABELS[flagship.status] ?? flagship.status}
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {flagship.title}
                    </h3>

                    <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">
                      {cleanProjectText(flagship)}
                    </p>

                    <TechTagList technologies={flagship.technologies} max={4} />

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/projects/${flagship.slug}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        Go inside Case Study
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Visual preview panel on right */}
                  <div className="lg:col-span-5">
                    <TiltCard maxTilt={3.5}>
                      {!isPlaceholder(flagship.coverImage?.src) ? (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted">
                          <Image
                            src={flagship.coverImage.src}
                            alt={flagship.coverImage.alt || flagship.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 480px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="atelier-grid relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface-band p-5">
                          <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                            <span>ARCHITECTURE VIEW</span>
                            <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
                          </div>

                          <div className="my-auto flex flex-col gap-2">
                            <div className="flex flex-wrap gap-2 font-mono text-xs">
                              <span className="rounded-md border border-border bg-card px-2.5 py-1 text-foreground">
                                Visual Inputs
                              </span>
                              <span className="self-center text-muted-foreground">→</span>
                              <span className="rounded-md border border-brand/40 bg-brand/10 px-2.5 py-1 text-brand">
                                Semantic Search
                              </span>
                              <span className="self-center text-muted-foreground">→</span>
                              <span className="rounded-md border border-border bg-card px-2.5 py-1 text-foreground">
                                Event Discovery
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
                            <span>{flagship.category}</span>
                            <span>Case study available →</span>
                          </div>
                        </div>
                      )}
                    </TiltCard>
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* ── #2 Prominent Visual Engineering Card (uses real Steering Geometry image.png) ── */}
            {secondaryVisual && (
              <SpotlightCard>
                <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-7 lg:grid-cols-12">
                  {/* Image left on desktop for visual rhythm alternation */}
                  <div className="lg:col-span-5">
                    {!isPlaceholder(secondaryVisual.coverImage?.src) ? (
                      <Link
                        href={`/projects/${secondaryVisual.slug}`}
                        className="group/img relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted"
                      >
                        <Image
                          src={secondaryVisual.coverImage.src}
                          alt={secondaryVisual.coverImage.alt || secondaryVisual.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 440px"
                          className="object-cover transition-transform duration-300 group-hover/img:scale-[1.03]"
                        />
                      </Link>
                    ) : (
                      <div className="flex aspect-[16/10] items-center justify-center rounded-xl border border-border bg-muted">
                        <Layers className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-brand">02</span>
                      {secondaryVisual.category && (
                        <Badge variant="secondary" className="font-mono text-xs">
                          {secondaryVisual.category}
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {secondaryVisual.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {cleanProjectText(secondaryVisual)}
                    </p>

                    <TechTagList technologies={secondaryVisual.technologies} max={3} />

                    <div className="pt-1">
                      <Link
                        href={`/projects/${secondaryVisual.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
                      >
                        Go inside Case Study
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* ── #3 & #4 Balanced Editorial Pair ── */}
            {remainingPair.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {remainingPair.map((project, index) => (
                  <SpotlightCard key={project.slug}>
                    <div className="flex h-full flex-col justify-between gap-4 p-6 sm:p-7">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-brand">
                              {String(index + 3).padStart(2, "0")}
                            </span>
                            {project.category && (
                              <Badge variant="secondary" className="font-mono text-xs">
                                {project.category}
                              </Badge>
                            )}
                          </div>
                          {project.status && (
                            <span className="font-mono text-[11px] text-muted-foreground">
                              {STATUS_LABELS[project.status] ?? project.status}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                          {project.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {cleanProjectText(project)}
                        </p>

                        <TechTagList technologies={project.technologies} max={3} />
                      </div>

                      <div className="border-t border-border/70 pt-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
                        >
                          Go inside Case Study
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}

          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
