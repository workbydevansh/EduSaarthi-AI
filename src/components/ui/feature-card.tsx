type FeatureCardProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function FeatureCard({ eyebrow, title, description }: FeatureCardProps) {
  return (
    <article className="rounded-[28px] border border-ink/5 bg-white/75 p-6 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ember">{eyebrow}</p>
      <h3 className="mt-3 text-2xl font-bold text-ink">{title}</h3>
      <p className="mt-4 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

