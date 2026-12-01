import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSkillGroups } from "@/lib/data";

export function SkillsSnapshot() {
  const groups = getSkillGroups();

  if (groups.length === 0) return null;

  const preview = groups.slice(0, 3);

  return (
    <section className="py-16 border-t border-border">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
        <Link
          href="/skills"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-hover transition-colors"
        >
          All skills <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((group) => {
          const groupTitle = group.title ?? group.name;
          return (
            <div
              key={groupTitle}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-semibold text-sm mb-3 text-foreground">
                {groupTitle}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill.name ?? skill}
                    className="font-mono text-xs bg-muted rounded-md px-2 py-1 text-muted-foreground"
                  >
                    {skill.name ?? skill}
                  </span>
                ))}
                {group.skills.length > 4 && (
                  <span className="font-mono text-xs bg-muted rounded-md px-2 py-1 text-muted-foreground">
                    +{group.skills.length - 4}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
