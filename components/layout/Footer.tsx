import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[1024px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <span className="font-mono">© {year} Karl Caniel</span>
          <span aria-hidden="true">·</span>
          <span>Built with Next.js &amp; TypeScript</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
          <Link
            href="/projects"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Projects
          </Link>
          <a
            href="https://github.com/MagbanuaKarl"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://github.com/MagbanuaKarl/KiksPortfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Source
          </a>
          <Link
            href="/admin"
            className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
