import { ReadableText } from "./ReadableText";

type RoleCardProps = {
  title: string;
  description: string;
  badge: string;
  delay?: number;
};

export function RoleCard({ title, description, badge, delay = 0 }: RoleCardProps) {
  return (
    <article
      className="card-hover rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-sky-500 to-emerald-400" />
          <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950 sm:text-[1.1rem]">{title}</h3>
        </div>
        <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-slate-600 shadow-sm">
          {badge}
        </span>
      </div>
      <ReadableText className="mt-3 reading-body">{description}</ReadableText>
    </article>
  );
}
