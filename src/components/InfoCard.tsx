type InfoCardProps = {
  title: string;
  description: string;
  delay?: number;
};

export function InfoCard({ title, description, delay = 0 }: InfoCardProps) {
  return (
    <article
      className="card-hover rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
