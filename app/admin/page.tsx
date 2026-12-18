"use client";

export const dynamic = "force-dynamic";

import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProfileSection from "./ProfileSection";
import ProjectsSection from "./ProjectsSection";
import { getProjects } from "@/lib/projects";
import { getProfile } from "@/lib/profile";

type DashboardStats = {
  totalProjects: number;
  featuredProjects: number;
  skillsCount: number;
  profileComplete: boolean;
};

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    Promise.all([getProjects(), getProfile()])
      .then(([projects, profile]) => {
        if (cancelled) return;
        setStats({
          totalProjects: projects.length,
          featuredProjects: projects.filter((p) => p.featured).length,
          skillsCount: profile?.skills?.length ?? 0,
          profileComplete: Boolean(
            profile?.name && profile?.role && profile?.summary
          ),
        });
      })
      .catch(() => {
        // Non-blocking: individual sections handle their own errors
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (loading) {
    return (
      <main className="page-shell flex items-center justify-center">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          Loading dashboard...
        </p>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="page-shell">
      <div className="page-shell__inner space-y-10">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label mb-1">Dashboard</p>
            <h1 className="text-3xl font-semibold text-[var(--text-primary)]">
              Portfolio Admin
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Signed in as {user.email}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            Authenticated
          </span>
        </div>

        {/* Real Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Projects"
            value={stats ? String(stats.totalProjects) : "—"}
          />
          <StatCard
            label="Featured"
            value={stats ? String(stats.featuredProjects) : "—"}
          />
          <StatCard
            label="Core Skills"
            value={stats ? String(stats.skillsCount) : "—"}
          />
          <StatCard
            label="Profile"
            value={
              stats
                ? stats.profileComplete
                  ? "Configured"
                  : "Incomplete"
                : "—"
            }
          />
        </div>

        <ProfileSection />
        <ProjectsSection />
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface p-5">
      <p className="mono-label mb-2">{label}</p>
      <p className="text-2xl font-semibold text-[var(--text-primary)]">
        {value}
      </p>
    </div>
  );
}
