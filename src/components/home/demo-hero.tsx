const productPillars = [
  "Chat-first tutoring",
  "Image doubt solving",
  "Roadmaps with resources",
  "Weakness analytics",
];

const heroStats = [
  { label: "Core flows", value: "4" },
  { label: "Language modes", value: "2" },
  { label: "AI stack", value: "Gemini" },
];

export function DemoHero() {
  return (
    <section className="section-shell mt-6 scroll-mt-28">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr]">
        <div className="demo-panel demo-glow relative overflow-hidden rounded-[40px] px-7 py-10 sm:px-10 sm:py-12">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal/50 to-transparent" />
          <div className="absolute -left-20 top-10 h-40 w-40 rounded-full bg-teal/10 blur-3xl" />
          <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-orange-200/35 blur-3xl" />

          <div className="relative fade-up">
            <p className="section-kicker">Hackathon Demo Ready</p>
            <h1
              className="mt-4 max-w-4xl text-5xl leading-[1.02] text-ink sm:text-6xl xl:text-7xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              An AI study companion that teaches, solves, plans, and spots weak areas.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              EduSaarthi AI turns the hackathon demo into one coherent product experience: a modern
              tutor chat, image-based solving, structured roadmaps, and a weakness dashboard that
              updates as the student interacts.
            </p>
          </div>

          <div className="relative mt-8 flex flex-wrap gap-3 fade-up-delay">
            <a
              href="#tutor"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Try Live Tutor
            </a>
            <a
              href="#dashboard"
              className="rounded-full border border-ink/10 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal/30 hover:bg-white"
            >
              View Weakness Dashboard
            </a>
          </div>

          <div className="relative mt-8 flex flex-wrap gap-2">
            {productPillars.map((item) => (
              <span
                key={item}
                className="rounded-full border border-ink/8 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <div className="demo-panel float-soft rounded-[34px] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="section-kicker">Demo Snapshot</p>
                <h2 className="mt-3 text-2xl font-bold text-ink">Built to look confident on stage</h2>
              </div>
              <div className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                MVP live
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {heroStats.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-[24px] border border-ink/8 bg-white/80 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold text-ink">{stat.value}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="demo-panel rounded-[34px] p-6">
            <p className="section-kicker">What The Demo Shows</p>
            <div className="mt-5 space-y-3">
              <div className="rounded-[22px] border border-ink/8 bg-white/80 px-4 py-4">
                <p className="text-sm font-semibold text-ink">Tutor experience</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  ChatGPT-like conversation flow with fast explanations and language toggling.
                </p>
              </div>
              <div className="rounded-[22px] border border-ink/8 bg-white/80 px-4 py-4">
                <p className="text-sm font-semibold text-ink">Reasoning beyond chat</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  OCR-powered question solving and roadmap generation from a single visual system.
                </p>
              </div>
              <div className="rounded-[22px] border border-ink/8 bg-white/80 px-4 py-4">
                <p className="text-sm font-semibold text-ink">Retention story</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Mongo-backed weakness insights that make the product feel smarter over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
