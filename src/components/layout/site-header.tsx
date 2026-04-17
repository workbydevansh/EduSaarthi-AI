import { LanguageToggle } from "./language-toggle";

export function SiteHeader() {
  return (
    <header className="section-shell sticky top-4 z-20">
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-[30px] px-5 py-3">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-teal">EDUSAARTHI AI</p>
          <p className="text-xs text-slate-500">Tutor, image solving, roadmaps, and weakness tracking</p>
        </div>
        <nav className="hidden items-center gap-2 rounded-full border border-ink/8 bg-white/70 px-2 py-1 md:flex">
          <a
            href="#tutor"
            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 transition hover:bg-slate-100"
          >
            Tutor
          </a>
          <a
            href="#doubt-solver"
            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 transition hover:bg-slate-100"
          >
            Doubts
          </a>
          <a
            href="#roadmap"
            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 transition hover:bg-slate-100"
          >
            Roadmaps
          </a>
          <a
            href="#dashboard"
            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 transition hover:bg-slate-100"
          >
            Insights
          </a>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageToggle />
          <div className="rounded-full bg-white/70 px-4 py-2 text-xs font-semibold text-slate-600">
            Next.js + Express + MongoDB + Gemini
          </div>
        </div>
      </div>
    </header>
  );
}
