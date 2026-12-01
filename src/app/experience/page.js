import Link from "next/link";
import { ArrowRight, Award, ExternalLink } from "lucide-react";
import {
  getPublishedAchievements,
  getPublishedExperience,
} from "@/lib/data";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ExperienceItem } from "@/components/ExperienceItem";

export const metadata = {
  title: "Experience",
  description:
    "Internships, research, competitions and verified achievements.",
};

const isPlaceholder = (val) => !val || String(val).startsWith("[");

export default function ExperiencePage() {
  const experiences = getPublishedExperience();
  const achievements = getPublishedAchievements();

  const hasContent = experiences.length > 0 || achievements.length > 0;

  return (
    <main className="flex-1">
      <Container>
        <div className="py-16 flex flex-col gap-12 max-w-3xl mx-auto">
          <header className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Experience
            </h1>
            <p className="max-w-2xl text-muted-foreground leading-relaxed">
              Verified internships, engineering research, competitions and technical achievements.
            </p>
          </header>

          {!hasContent ? (
            <div className="rounded-xl border-2 border-dashed border-border p-12 text-center flex flex-col items-center gap-4">
              <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
                Verified experience and achievement records will appear here once finalized.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-hover transition-colors"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  About me
                </Link>
              </div>
            </div>
          ) : (
            <>
              {experiences.length > 0 && (
                <section className="flex flex-col gap-5">
                  {experiences.map((item) => (
                    <ExperienceItem key={item.id ?? item.title} item={item} />
                  ))}
                </section>
              )}

              {achievements.length > 0 && (
                <section
                  className={`flex flex-col gap-6 ${
                    experiences.length > 0 ? "border-t border-border pt-10" : ""
                  }`}
                >
                  <SectionHeading title="Achievements & Recognition" />
                  <div className="flex flex-col gap-4">
                    {achievements.map((ach) => (
                      <article
                        key={ach.id ?? ach.title}
                        className="rounded-xl border border-border bg-card p-5 flex items-start gap-4"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-brand">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="flex flex-col gap-1 flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-semibold text-base">
                              {ach.title}
                            </h3>
                            {!isPlaceholder(ach.date) && (
                              <time className="font-mono text-xs text-muted-foreground">
                                {ach.date}
                              </time>
                            )}
                          </div>
                          {!isPlaceholder(ach.issuerOrEvent) && (
                            <p className="text-sm text-brand font-medium">
                              {ach.issuerOrEvent}
                            </p>
                          )}
                          {!isPlaceholder(ach.description) && (
                            <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                              {ach.description}
                            </p>
                          )}
                          {!isPlaceholder(ach.proofUrl) && (
                            <a
                              href={ach.proofUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-brand-hover transition-colors w-fit"
                            >
                              View verification
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </Container>
    </main>
  );
}
