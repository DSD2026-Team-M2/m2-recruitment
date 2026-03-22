import { useTranslation } from "react-i18next";

type DiagramNodeProps = {
  title: string;
  subtle?: boolean;
  accent?: boolean;
};

function DiagramNode({ title, subtle = false, accent = false }: DiagramNodeProps) {
  return (
    <div
      className={`rounded-2xl border px-4 py-3 text-center text-sm font-medium shadow-sm transition hover:-translate-y-1 ${
        accent
          ? "border-blue-200 bg-blue-50 text-blue-900"
          : subtle
            ? "border-slate-200 bg-slate-50 text-slate-700"
            : "border-slate-300 bg-white text-slate-900"
      }`}
    >
      {title}
    </div>
  );
}

export function ArchitectureDiagram() {
  const { t } = useTranslation();
  const m2Tags = [t("system.m2Tag1"), t("system.m2Tag2"), t("system.m2Tag3"), t("system.m2Tag4")];

  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <div className="grid gap-4">
          <DiagramNode title={t("system.sensor")} subtle />
          <div className="mx-auto h-6 w-px bg-slate-300" />
          <DiagramNode title={t("system.server")} subtle />
          <div className="mx-auto h-6 w-px bg-slate-300" />
          <DiagramNode title={t("system.monitor")} />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="relative rounded-2xl border border-slate-200 bg-white p-4">
              <span className="absolute -top-3 left-4 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-500">
                {t("system.branchLabel")}
              </span>
              <DiagramNode title={t("system.m1")} subtle />
            </div>
            <div className="relative rounded-2xl border border-blue-200 bg-white p-4">
              <span className="absolute -top-3 left-4 rounded-full border border-blue-200 bg-blue-50 px-2 py-1 text-xs text-blue-700">
                {t("system.apiBadge")}
              </span>
              <DiagramNode title={t("system.m2")} accent />
              <p className="mt-4 text-sm leading-6 text-slate-600">{t("system.apiNote")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{t("system.focusTitle")}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {m2Tags.map((tag) => (
            <span key={tag} className="chip border-blue-100 bg-blue-50 text-blue-700">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <p className="text-sm leading-6 text-slate-600">
            {t("system.apiBadge")} {t("system.apiNote")}
          </p>
        </div>
      </div>
    </div>
  );
}
