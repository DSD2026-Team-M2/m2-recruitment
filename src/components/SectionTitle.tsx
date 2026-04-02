import { ReadableText } from "./ReadableText";

type SectionTitleProps = {
  title: string;
  description: string;
};

export function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <div className="max-w-4xl">
      <div className="h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-teal-400" />
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 sm:text-[2rem]">{title}</h2>
      <div className="highlight-panel mt-4 max-w-3xl px-4 py-4 sm:px-5">
        <ReadableText className="reading-lead" minWordsForBionic={12}>
          {description}
        </ReadableText>
      </div>
    </div>
  );
}
