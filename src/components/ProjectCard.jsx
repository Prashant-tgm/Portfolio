"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const STATUS_STYLES = {
  completed: "bg-emerald-800 text-white",
  "in-progress": "bg-amber-800 text-white",
  archived: "bg-zinc-700 text-white",
};

const STATUS_LABELS = {
  completed: "Completed",
  "in-progress": "In Progress",
  archived: "Archived",
};

export function ProjectCard({ project }) {
  const shouldReduce = useReducedMotion();

  const {
    slug,
    title,
    shortDescription,
    category,
    status,
    technologies = [],
    coverImage,
  } = project;

  const isPlaceholder = (val) => !val || String(val).startsWith("[");

  const visibleTags = technologies.slice(0, 3);
  const extraCount = technologies.length - 3;

  return (
    <motion.article
      whileHover={shouldReduce ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative flex flex-col rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Cover image / typographic fallback */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        {!isPlaceholder(coverImage?.src) ? (
          <Image
            src={coverImage.src}
            alt={coverImage.alt || title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-1 p-4 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {category || "Project"}
            </span>
            <span className="text-sm font-semibold text-foreground/70 line-clamp-2">
              {title}
            </span>
          </div>
        )}

        {/* Status badge overlay */}
        {status && (
          <span
            className={`absolute top-2 right-2 text-xs font-medium px-2 py-0.5 rounded-full ${
              STATUS_STYLES[status] ?? "bg-zinc-500/90 text-white"
            }`}
          >
            {STATUS_LABELS[status] ?? status}
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 gap-3 p-5">
        {/* Category */}
        {category && (
          <span className="font-mono text-xs uppercase tracking-widest text-brand">
            {category}
          </span>
        )}

        {/* Title */}
        <h3 className="font-semibold text-base leading-snug">{title}</h3>

        {/* Short description */}
        {!isPlaceholder(shortDescription) && (
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {shortDescription}
          </p>
        )}

        {/* Tech Stack */}
        {visibleTags.length > 0 && (
          <div className="mt-auto flex flex-col gap-2 pt-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              Tech Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {visibleTags.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-xs font-mono">
                  {tech}
                </Badge>
              ))}
              {extraCount > 0 && (
                <Badge variant="secondary" className="text-xs font-mono">
                  +{extraCount}
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer link */}
      <Link
        href={`/projects/${slug}`}
        className="flex items-center gap-1 px-5 py-3 border-t border-border text-sm font-medium text-brand hover:text-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        View case study
        <ArrowUpRight size={14} />
      </Link>
    </motion.article>
  );
}
