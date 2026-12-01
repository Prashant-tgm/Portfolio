import { ProjectCard } from "@/components/ProjectCard";

export function ProjectGrid({ projects = [] }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-border p-12 text-center text-muted-foreground">
        <p className="text-sm">No projects to display yet.</p>
      </div>
    );
  }

  const gridCols =
    projects.length === 1
      ? "grid-cols-1"
      : projects.length === 2 || projects.length === 4
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
