import { ReadableText } from "./ReadableText";

type InfoCardProps = {
  title: string;
  description: string;
  delay?: number;
};

export function InfoCard({ title, description, delay = 0 }: InfoCardProps) {
  return (
    <article
      className="card-hover rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-teal-400" />
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950 sm:text-[1.1rem]">{title}</h3>
      <ReadableText className="mt-3 reading-body">{description}</ReadableText>
    </article>
  );
}
