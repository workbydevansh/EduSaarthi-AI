"use client";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const isDevelopment = process.env.NODE_ENV !== "production";

  return (
    <main className="section-shell flex min-h-[70vh] items-center justify-center py-16">
      <div className="demo-panel w-full max-w-2xl rounded-[36px] px-8 py-12">
        <div className="inline-flex rounded-full bg-red-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-700">
          Something went wrong
        </div>

        <h1
          className="mt-6 text-4xl leading-tight text-ink sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The app hit an unexpected issue.
        </h1>

        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          Please try reloading this section. If the problem continues, verify the backend
          deployment and environment variables.
        </p>

        {isDevelopment ? (
          <pre className="mt-6 overflow-x-auto rounded-[28px] border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-800">
            {error.message}
          </pre>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-ink/10 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal/30 hover:bg-slate-50"
          >
            Reload Page
          </button>
        </div>
      </div>
    </main>
  );
}
