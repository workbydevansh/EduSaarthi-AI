import { FeatureCard } from "@/components/ui/feature-card";

const cards = [
  {
    title: "Frontend",
    description:
      "Next.js App Router, TypeScript, Tailwind CSS, reusable components, API service helpers, and frontend utils.",
    eyebrow: "/frontend",
  },
  {
    title: "Backend",
    description:
      "Express + TypeScript with routes, controllers, services, middlewares, and config separated for scale.",
    eyebrow: "/backend",
  },
  {
    title: "AI and OCR",
    description:
      "Dedicated service folders for Gemini and OCR keep feature logic modular and easy to swap or extend.",
    eyebrow: "/services",
  },
];

export function ArchitectureGrid() {
  return (
    <section className="section-shell mt-10 sm:mt-14">
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <FeatureCard
            key={card.title}
            title={card.title}
            description={card.description}
            eyebrow={card.eyebrow}
          />
        ))}
      </div>
    </section>
  );
}

