import { env } from "@/utils/env";

const launchHighlights = [
  "Chat-first AI Tutor for student Q&A",
  "Image-based doubt solving with OCR-ready backend",
  "Roadmap generator for personalized learning plans",
  "Weakness tracking hooks for progress analytics",
  "Hinglish and multilingual support from day one",
];

export function HeroSection() {
  return (
    <section className="section-shell mt-6">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.9fr]">
        <div className="glass-panel relative overflow-hidden rounded-[32px] px-7 py-10 shadow-soft sm:px-10">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal via-emerald-400 to-amber-400" />
          <div className="mb-5 flex flex-wrap gap-3 text-sm font-semibold text-ink/75">
            <span className="rounded-full bg-white/75 px-4 py-2">Gemini-powered</span>
            <span className="rounded-full bg-teal/10 px-4 py-2 text-teal">Multimodal-ready</span>
            <span className="rounded-full bg-amber-100 px-4 py-2 text-orange-700">Hackathon-speed MVP</span>
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal">
            EduSaarthi AI
          </p>
          <h1
            className="max-w-3xl text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            A scalable AI mentor stack for tutoring, doubt solving, and personalized growth.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            The repo is now structured for hackathon speed without becoming messy later: Next.js
            on the frontend, Express on the backend, and clear service layers for Gemini and OCR.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#foundation"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Explore foundation
            </a>
            <span className="rounded-full border border-ink/10 bg-white/60 px-6 py-3 text-sm font-medium text-slate-600">
              API base: {env.apiBaseUrl}
            </span>
          </div>
        </div>

        <div className="glass-panel rounded-[32px] p-7 shadow-soft sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ember">
                Starter Scope
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">Boilerplate ready to extend</h2>
            </div>
            <div className="rounded-2xl bg-amber-50 px-4 py-2 text-xs font-semibold text-orange-700">
              Demo-first architecture
            </div>
          </div>

          <div className="space-y-3">
            {launchHighlights.map((item, index) => (
              <div
                key={item}
                className="rounded-2xl border border-white/50 bg-white/75 px-4 py-4 text-sm text-slate-700"
              >
                <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal/10 font-semibold text-teal">
                  0{index + 1}
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
