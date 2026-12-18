import Link from "next/link";
import { getProfile } from "@/lib/profile.server";
import { getPublicProjects } from "@/lib/publicProjects.server";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const revalidate = 60;

const CAPABILITIES = [
  {
    index: "01",
    title: "Web & Mobile Applications",
    description:
      "End-to-end interfaces and cross-platform apps built with Next.js, TypeScript, React, and Flutter — structured for maintainability and clean state boundaries.",
  },
  {
    index: "02",
    title: "Backend & Automation Systems",
    description:
      "Headless Python and PHP services for filesystem automation, biometric hardware log retrieval, and scheduled background processing with failure recovery.",
  },
  {
    index: "03",
    title: "Data Pipelines & Cloud",
    description:
      "Production data flows across PostgreSQL, MySQL, InfluxDB, Firebase, and Supabase — backed by strict access rules and automated CI checks.",
  },
];

export default async function HomePage() {
  const [profile, allProjects] = await Promise.all([
    getProfile(),
    getPublicProjects(),
  ]);

  const featuredProjects = allProjects.filter((p) => p.featured);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 4);

  const skillSet = new Set<string>([
    ...(profile.skills ?? []),
    ...allProjects.flatMap((p) => p.techStack ?? []),
  ]);
  const skills = Array.from(skillSet);

  return (
    <main className="page-shell">
      <div className="page-shell__inner space-y-20 sm:space-y-24">
        {/* Hero */}
        <section className="animate-fade-in pt-4 sm:pt-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-5">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span>{profile.role}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--text-primary)] mb-6">
            {profile.name}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] mb-6">
            {profile.summary}
          </p>

          {profile.proof && (
            <div className="max-w-2xl border-l-2 border-[var(--accent)] pl-4 py-0.5 mb-8">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                {profile.proof}
              </p>
            </div>
          )}

          {/* Primary & Social Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
            >
              View Projects
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <svg
                  className="h-4 w-4 text-[var(--text-secondary)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Resume
              </a>
            )}

            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            )}

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            )}
          </div>
        </section>

        {/* Selected Work */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <p className="mono-label mb-1">Selected Work</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              All projects ({allProjects.length})
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {displayProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {displayProjects.map((project, index) => (
                <ProjectCard
                  key={project.id ?? project.title}
                  project={project}
                  index={index + 1}
                  compact
                />
              ))}
            </div>
          ) : (
            <div className="surface p-10 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No featured projects yet.
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Check back soon or explore repositories directly on GitHub.
              </p>
            </div>
          )}
        </section>

        {/* Engineering Focus */}
        <section className="space-y-6">
          <div className="border-b border-[var(--border)] pb-4">
            <p className="mono-label mb-1">Capabilities</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Engineering Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => (
              <div key={cap.index} className="surface p-6 flex flex-col gap-3">
                <span className="font-mono text-xs text-[var(--accent)]">
                  {cap.index}
                </span>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack (Single unified section — no triple duplication) */}
        {skills.length > 0 && (
          <section className="space-y-5">
            <div className="border-b border-[var(--border)] pb-4">
              <p className="mono-label mb-1">Toolbox</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Technologies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
