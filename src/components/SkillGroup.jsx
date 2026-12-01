import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * SkillGroup — renders a grouped category of verified skills without arbitrary proficiency bars.
 * Connects skills to published project slugs when provided.
 */
export function SkillGroup({ title, skills = [], projectTitlesBySlug = {} }) {
  if (!skills || skills.length === 0) return null;

  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold tracking-tight mb-4">{title}</h2>
      <div className="flex flex-col gap-3">
        {skills.map((skill) => {
          const isObj = typeof skill === "object" && skill !== null;
          const name = isObj ? skill.name : skill;
          const note = isObj ? skill.note : null;
          const evidence = isObj && Array.isArray(skill.evidenceProjects)
            ? skill.evidenceProjects.filter((slug) => projectTitlesBySlug[slug])
            : [];

          return (
            <div
              key={name}
              className="flex flex-col gap-1.5 border-b border-border/60 pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-sm font-medium text-foreground">
                  {name}
                </span>
                {note && !note.startsWith("[") && (
                  <p className="text-sm text-muted-foreground">{note}</p>
                )}
              </div>

              {evidence.length > 0 && (
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {evidence.map((slug) => (
                    <Link
                      key={slug}
                      href={`/projects/${slug}`}
                      className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground hover:text-brand transition-colors"
                    >
                      {projectTitlesBySlug[slug]}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
