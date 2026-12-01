import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const isPlaceholder = (val) => !val || String(val).startsWith("[");

function formatType(type = "") {
  if (!type) return null;
  return type.charAt(0).toUpperCase() + type.slice(1);
}

/**
 * ExperienceItem — chronological card for internships, research, competitions, or leadership.
 */
export function ExperienceItem({ item }) {
  const {
    title,
    organization,
    type,
    startDate,
    endDate,
    summary,
    contributions = [],
    links = [],
  } = item;

  const hasStart = !isPlaceholder(startDate);
  const hasEnd = !isPlaceholder(endDate);
  const dateLabel = hasStart
    ? `${startDate} — ${hasEnd ? endDate : "Present"}`
    : hasEnd
    ? endDate
    : null;

  const validContributions = contributions.filter((c) => !isPlaceholder(c));
  const validLinks = links.filter((l) => {
    const url = typeof l === "string" ? l : l?.url;
    return !isPlaceholder(url);
  });

  return (
    <article className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {type && (
              <Badge variant="secondary" className="font-mono text-xs">
                {formatType(type)}
              </Badge>
            )}
          </div>
          {!isPlaceholder(organization) && (
            <p className="text-sm font-medium text-brand">{organization}</p>
          )}
        </div>

        {dateLabel && (
          <time className="font-mono text-xs text-muted-foreground shrink-0">
            {dateLabel}
          </time>
        )}
      </div>

      {!isPlaceholder(summary) && (
        <p className="text-sm text-muted-foreground leading-relaxed">
          {summary}
        </p>
      )}

      {validContributions.length > 0 && (
        <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm text-muted-foreground">
          {validContributions.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      )}

      {validLinks.length > 0 && (
        <div className="flex flex-wrap gap-3 pt-1">
          {validLinks.map((link, idx) => {
            const url = typeof link === "string" ? link : link.url;
            const label = typeof link === "string" ? "Reference" : link.label || "Reference";
            return (
              <a
                key={url + idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:text-brand-hover transition-colors"
              >
                {label}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}
    </article>
  );
}
