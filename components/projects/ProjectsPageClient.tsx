"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/types/projects";

type ClientProps = {
  projects: Project[];
  featuredCount: number;
};

export function ProjectsPageClient({ projects, featuredCount }: ClientProps) {
  const [filter, setFilter] = useState<"all" | "featured">("all");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const topTechs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const tech of p.techStack ?? []) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name]) => name);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter === "featured" && !p.featured) return false;
      if (selectedTech && !(p.techStack ?? []).includes(selectedTech)) {
        return false;
      }
      if (!q) return true;
      const inTitle = p.title.toLowerCase().includes(q);
      const inDesc = p.description.toLowerCase().includes(q);
      const inTech = (p.techStack ?? []).some((t) =>
        t.toLowerCase().includes(q)
      );
      return inTitle || inDesc || inTech;
    });
  }, [projects, filter, selectedTech, query]);

  const hasActiveFilters =
    filter !== "all" || selectedTech !== null || query.trim() !== "";

  function resetFilters() {
    setFilter("all");
    setSelectedTech(null);
    setQuery("");
  }

  return (
    <main className="page-shell">
      <div className="page-shell__inner space-y-10">
        {/* Header */}
        <section className="animate-fade-in space-y-6 border-b border-[var(--border)] pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono-label mb-2">Archive</p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                Projects
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                {projects.length}{" "}
                {projects.length === 1 ? "project" : "projects"} spanning web
                applications, backend services, and automation tools.
              </p>
            </div>

            {/* All / Featured segmented control */}
            <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 w-fit">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  filter === "all"
                    ? "bg-[var(--surface-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                All ({projects.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("featured")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  filter === "featured"
                    ? "bg-[var(--surface-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Featured ({featuredCount})
              </button>
            </div>
          </div>

          {/* Search & Tech Filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
                />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or stack..."
                aria-label="Search projects"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
              />
            </div>

            {topTechs.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {topTechs.map((tech) => {
                  const active = selectedTech === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() =>
                        setSelectedTech(active ? null : tech)
                      }
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="ml-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="surface p-12 text-center">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              No matching projects
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Try adjusting your search or clearing the active filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id ?? project.title}
                project={project}
                index={index + 1}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
