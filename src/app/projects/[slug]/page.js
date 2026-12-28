import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, FileText, Video } from "lucide-react";
import { getAllPublishedSlugs, getProjectBySlug, getProfile } from "@/lib/data";
import { isPlaceholder, stripPlaceholders } from "@/lib/format";
import { Container } from "@/components/Container";
import { Badge } from "@/components/ui/badge";
import { ProjectQuickFacts } from "@/components/ProjectQuickFacts";
import { ImageGallery } from "@/components/ImageGallery";
import { GitHubIcon } from "@/components/icons/BrandIcons";

export async function generateStaticParams() {
  return getAllPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const profile = getProfile();
  return {
    title: project.title,
    description: project.shortDescription?.startsWith("[")
      ? `A project by ${profile.name}.`
      : project.shortDescription,
    openGraph: {
      title: `${project.title} | ${profile.name}`,
      description: project.shortDescription?.startsWith("[")
        ? `A project by ${profile.name}.`
        : project.shortDescription,
    },
  };
}

/* ── helpers ─────────────────────────────────────────────────── */

function CaseStudySection({ heading, content }) {
  if (isPlaceholder(content)) return null;
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight mb-3">{heading}</h2>
      <p className="text-muted-foreground leading-relaxed">{content}</p>
    </section>
  );
}

function MetricCard({ name, value, context }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-1">
      <span className="text-2xl font-bold text-brand">{value}</span>
      <span className="text-sm font-medium">{name}</span>
      {context && (
        <span className="text-xs text-muted-foreground">{context}</span>
      )}
    </div>
  );
}

/* ── page ─────────────────────────────────────────────────────── */

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const {
    title,
    category,
    shortDescription,
    description,
    coverImage,
    gallery = [],
    links = {},
    caseStudy = {},
    metrics = [],
    architectureImage,
  } = project;

  const overviewText = stripPlaceholders(description);

  const hasLinks =
    links.github || links.demo || links.report || links.video;

  const hasMetrics = metrics.length > 0;

  const archImg =
    caseStudy.architectureImage || architectureImage || null;

  return (
    <main className="flex-1">
      <Container>
        <article className="py-16 flex flex-col gap-12 max-w-3xl mx-auto">

          {/* Back link */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand transition-colors"
          >
            <ArrowLeft size={14} />
            All projects
          </Link>

          {/* ── Header ───────────────────────────────────────── */}
          <header className="flex flex-col gap-4">
            {category && (
              <span className="font-mono text-xs uppercase tracking-widest text-brand">
                {category}
              </span>
            )}
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            {!isPlaceholder(shortDescription) && (
              <p className="text-lg text-muted-foreground leading-relaxed">
                {shortDescription}
              </p>
            )}
          </header>

          {/* ── Cover image ──────────────────────────────────── */}
          {!isPlaceholder(coverImage?.src) && (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={coverImage.src}
                alt={coverImage.alt || title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
              {coverImage.caption && (
                <p className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-xs px-3 py-1.5 text-center">
                  {coverImage.caption}
                </p>
              )}
            </div>
          )}

          {/* ── Quick facts ──────────────────────────────────── */}
          <ProjectQuickFacts project={project} />

          {/* ── Metrics ──────────────────────────────────────── */}
          {hasMetrics && (
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-5">
                Key Results
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {metrics.map((m) => (
                  <MetricCard
                    key={m.name}
                    name={m.name}
                    value={m.value}
                    context={m.context}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ── Case study sections ───────────────────────────── */}
          <CaseStudySection
            heading="Overview"
            content={overviewText}
          />
          <CaseStudySection
            heading="Problem / Context"
            content={caseStudy.problem}
          />
          <CaseStudySection
            heading="Users & Context"
            content={caseStudy.contextOrUser}
          />
          <CaseStudySection
            heading="My Contribution"
            content={caseStudy.myContribution}
          />
          <CaseStudySection
            heading="Proposed Solution / Approach"
            content={caseStudy.approach}
          />

          {/* Architecture — text + optional image */}
          {!isPlaceholder(caseStudy.architecture) && (
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-3">
                Architecture
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {caseStudy.architecture}
              </p>
              {!isPlaceholder(archImg?.src) && (
                <figure className="flex flex-col gap-2">
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
                    <Image
                      src={archImg.src}
                      alt={archImg.alt || "Architecture diagram"}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 100vw, 800px"
                    />
                  </div>
                  {archImg.caption && (
                    <figcaption className="text-xs text-muted-foreground text-center">
                      {archImg.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </section>
          )}

          <CaseStudySection
            heading="Implementation"
            content={caseStudy.implementation}
          />
          <CaseStudySection
            heading="Evaluation"
            content={caseStudy.evaluation}
          />
          <CaseStudySection
            heading="Results"
            content={caseStudy.results}
          />
          <CaseStudySection
            heading="Limitations"
            content={caseStudy.limitations}
          />
          <CaseStudySection
            heading="Learnings"
            content={caseStudy.learnings}
          />
          <CaseStudySection
            heading="Future Work"
            content={caseStudy.futureWork}
          />

          {/* ── Gallery ──────────────────────────────────────── */}
          <ImageGallery images={gallery} />

          {/* ── Links row ────────────────────────────────────── */}
          {hasLinks && (
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4">
                Links
              </h2>
              <div className="flex flex-wrap gap-3">
                {links.github && (
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {links.demo && (
                  <a
                    href={links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:bg-brand-hover transition-colors"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
                {links.report && (
                  <a
                    href={links.report}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <FileText size={14} />
                    Report
                  </a>
                )}
                {links.video && (
                  <a
                    href={links.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <Video size={14} />
                    Video
                  </a>
                )}
              </div>
            </section>
          )}

          {/* ── Footer nav ───────────────────────────────────── */}
          <div className="border-t border-border pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand transition-colors"
            >
              <ArrowLeft size={14} />
              Back to all projects
            </Link>
          </div>

        </article>
      </Container>
    </main>
  );
}
