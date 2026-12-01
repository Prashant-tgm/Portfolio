import { getPublishedProjects } from "@/lib/data";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectFilters } from "@/components/ProjectFilters";

export const metadata = {
  title: "Projects",
  description:
    "Selected AI/ML, software engineering and research projects by Prashant Jatav — with case studies, technical decisions and implementation details.",
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <main className="flex-1">
      <Container>
        <div className="py-16">
          {/* Page header */}
          <div className="mb-10">
            <SectionHeading
              title="Projects"
              subtitle="Case studies and technical deep-dives across AI/ML, product engineering and research."
            />
          </div>

          {/* Filters + grid */}
          {projects.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-border p-16 text-center text-muted-foreground">
              <p className="text-sm">No published projects yet — check back soon.</p>
            </div>
          ) : (
            <ProjectFilters projects={projects} />
          )}
        </div>
      </Container>
    </main>
  );
}
