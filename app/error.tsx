"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-shell flex items-center justify-center">
      <div className="page-shell__inner max-w-md text-center space-y-4">
        <p className="mono-label">Error</p>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          Something went wrong
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          An unexpected error occurred while loading this page.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      </div>
    </main>
  );
}
