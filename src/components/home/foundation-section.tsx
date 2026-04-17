const foundationCards = [
  {
    title: "Frontend shell",
    description:
      "Next.js App Router with Tailwind, reusable home sections, API helpers, and utility folders ready for feature work.",
  },
  {
    title: "Backend shell",
    description:
      "Express with route-controller-service separation, centralized config, typed TypeScript setup, and clean middleware boundaries.",
  },
  {
    title: "AI service layer",
    description:
      "Dedicated AI and OCR services make Gemini integration and image doubt solving straightforward in the next step.",
  },
];

export function FoundationSection() {
  return (
    <section id="foundation" className="section-shell mt-10 sm:mt-14">
      <div className="rounded-[32px] border border-ink/5 bg-white/70 px-7 py-10 shadow-soft sm:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal">
              Project Foundation
            </p>
            <h2 className="mt-2 text-3xl font-bold text-ink">Structure that stays clean as features grow</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            This boilerplate keeps the codebase easy to demo now and easy to extend later, without
            overengineering the hackathon MVP.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {foundationCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[28px] border border-ink/5 bg-gradient-to-b from-white to-orange-50/35 p-6"
            >
              <div className="mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-teal/15 to-amber-100" />
              <h3 className="text-xl font-bold text-ink">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
