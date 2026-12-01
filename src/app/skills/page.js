import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedProjects, getSkillGroups } from "@/lib/data";
import { Container } from "@/components/Container";
import { SkillGroup } from "@/components/SkillGroup";

export const metadata = {
  title: "Skills",
  description:
    "Technical capabilities backed by project evidence across AI/ML, software engineering and research.",
};

export default function SkillsPage() {
  const groups = getSkillGroups();
  const projects = getPublishedProjects();

  const projectTitlesBySlug = Object.fromEntries(
    projects.map((p) => [p.slug, p.title])
  );

  return (
    <main className="flex-1">
      <Container>
        <div className="py-16 flex flex-col gap-10 max-w-4xl mx-auto">
          <header className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Skills
            </h1>
            <p className="max-w-2xl text-muted-foreground leading-relaxed">
              Grouped technical capabilities connected to verified projects — without arbitrary percentage bars.
            </p>
          </header>

          {groups.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-border p-12 text-center flex flex-col items-center gap-4">
              <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
                Verified skill entries will be linked here alongside project evidence as case studies are finalized.
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-hover transition-colors"
              >
                Explore projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {groups.map((group) => (
                <SkillGroup
                  key={group.title}
                  title={group.title}
                  skills={group.skills}
                  projectTitlesBySlug={projectTitlesBySlug}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </main>
  );
}
