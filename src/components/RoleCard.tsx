type RoleCardProps = {
  title: string;
  description: string;
  badge: string;
  delay?: number;
};

export function RoleCard({ title, description, badge, delay = 0 }: RoleCardProps) {
  return (
    <article
      className="card-hover rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex flex-wrap items-start gap-3">
        <h3 className="min-w-0 flex-1 text-lg font-semibold text-slate-900">{title}</h3>
        <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-slate-500">
          {badge}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
