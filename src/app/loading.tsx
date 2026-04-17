export default function Loading() {
  return (
    <main className="section-shell flex min-h-screen items-center justify-center py-16">
      <div className="demo-panel demo-glow w-full max-w-2xl rounded-[36px] px-8 py-12 text-center">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-teal/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal">
          <span className="h-2 w-2 rounded-full bg-teal pulse-soft" />
          Loading EduSaarthi AI
        </div>
        <h1
          className="mt-6 text-4xl leading-tight text-ink sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Preparing the mentor experience for you.
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          The app is loading the tutor workspace, learning tools, and dashboard sections.
        </p>
      </div>
    </main>
  );
}
