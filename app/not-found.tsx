import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell flex items-center justify-center">
      <div className="page-shell__inner max-w-md text-center space-y-4">
        <p className="mono-label">404</p>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            Back to overview
          </Link>
        </div>
      </div>
    </main>
  );
}
