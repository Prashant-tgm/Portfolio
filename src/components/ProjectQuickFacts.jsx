import { Badge } from "@/components/ui/badge";

/**
 * ProjectQuickFacts — compact metadata grid: role, year, collaboration, tech stack.
 * Renders only rows where data is non-placeholder.
 */

const isPlaceholder = (val) => !val || String(val).startsWith("[");

function FactRow({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm text-foreground">{children}</dd>
    </div>
  );
}

export function ProjectQuickFacts({ project }) {
  const { role, year, collaboration, technologies = [], status } = project;

  const hasAny =
    !isPlaceholder(role) ||
    year ||
    !isPlaceholder(collaboration) ||
    technologies.length > 0 ||
    status;

  if (!hasAny) return null;

  return (
    <aside
      aria-label="Project quick facts"
      className="rounded-xl border border-border bg-card p-6"
    >
      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {status && (
          <FactRow label="Status">
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                status === "completed"
                  ? "bg-emerald-800 text-white"
                  : status === "in-progress"
                  ? "bg-amber-800 text-white"
                  : "bg-zinc-700 text-white"
              }`}
            >
              {status === "in-progress"
                ? "In Progress"
                : status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </FactRow>
        )}

        {year && (
          <FactRow label="Year">{year}</FactRow>
        )}

        {!isPlaceholder(role) && (
          <FactRow label="My Role">{role}</FactRow>
        )}

        {!isPlaceholder(collaboration) && (
          <FactRow label="Team">{collaboration}</FactRow>
        )}

        {technologies.length > 0 && (
          <div className="flex flex-col gap-1 sm:col-span-2 lg:col-span-4">
            <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Technologies
            </dt>
            <dd className="flex flex-wrap gap-1.5">
              {technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono text-xs">
                  {tech}
                </Badge>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </aside>
  );
}
