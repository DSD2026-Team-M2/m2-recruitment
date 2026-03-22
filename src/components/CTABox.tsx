import { useTranslation } from "react-i18next";

export function CTABox() {
  const { t } = useTranslation();

  const items = [
    { label: t("cta.leadLabel"), value: t("cta.leadValue") },
    { label: t("cta.contactLabel"), value: t("cta.contactValue") },
    { label: t("cta.processLabel"), value: t("cta.processValue") },
    { label: t("cta.repoLabel"), value: t("cta.repoValue") },
    { label: t("cta.deadlineLabel"), value: t("cta.deadlineValue") },
  ].filter((item) => item.value.trim().length > 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr] lg:items-start">
      <div>
        <p className="chip border-green-200 bg-green-50 text-green-700">{t("cta.title")}</p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{t("cta.title")}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{t("cta.desc")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="mailto:2241461134@qq.com"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            {t("cta.primaryButton")}
          </a>
          <a
            href="https://github.com/DSD2026-Team-M2"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
          >
            {t("cta.secondaryButton")}
          </a>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <div className="grid gap-3">
          {items.map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
              <p className="mt-2 text-sm text-slate-700">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
