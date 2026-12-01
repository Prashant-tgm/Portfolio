"use client";

import { useState, useCallback } from "react";

/**
 * ProjectFilters — category filter pill buttons + filtered ProjectGrid.
 * Receives all published projects as props (server-fetched by parent).
 * Derives unique categories internally; holds active filter in state.
 */

import { ProjectGrid } from "@/components/ProjectGrid";

export function ProjectFilters({ projects = [] }) {
  const [active, setActive] = useState("All");

  // Derive unique categories, preserving insertion order
  const categories = ["All", ...Array.from(
    new Set(projects.map((p) => p.category).filter(Boolean))
  )];

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const handleFilter = useCallback((cat) => setActive(cat), []);

  return (
    <div className="flex flex-col gap-8">
      {/* Filter pills — only shown when there are multiple categories */}
      {categories.length > 2 && (
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                onClick={() => handleFilter(cat)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-brand/50 hover:text-foreground"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span
                    className={`ml-1.5 font-mono text-xs ${
                      isActive ? "text-brand-foreground/70" : "text-muted-foreground/70"
                    }`}
                  >
                    ({projects.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Result count */}
      <p className="text-sm text-muted-foreground -mt-4">
        {filtered.length === projects.length
          ? `${projects.length} project${projects.length !== 1 ? "s" : ""}`
          : `${filtered.length} of ${projects.length} project${projects.length !== 1 ? "s" : ""}`}
      </p>

      {/* Grid */}
      <ProjectGrid projects={filtered} />
    </div>
  );
}
