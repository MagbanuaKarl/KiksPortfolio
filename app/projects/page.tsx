import type { Metadata } from "next";
import { getPublicProjects } from "@/lib/publicProjects.server";
import { ProjectsPageClient } from "@/components/projects/ProjectsPageClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected software engineering projects by Karl Caniel across Next.js, TypeScript, Python, PHP, Flutter, and cloud databases.",
};

export default async function ProjectsPage() {
  const projects = (await getPublicProjects()).sort(
    (a, b) => Number(b.featured) - Number(a.featured)
  );
  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <ProjectsPageClient projects={projects} featuredCount={featuredCount} />
  );
}
