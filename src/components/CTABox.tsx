import { useTranslation } from "react-i18next";

import { ReadableText } from "./ReadableText";

export function CTABox() {
  const { t } = useTranslation();
  const quickLinks = [
    { label: t("links.portal"), href: "https://dsd2026-team-m2.github.io/project-portal/" },
    { label: t("links.mainPage"), href: "https://dsd2026-team-m2.github.io/project-main-web/#/p/p-001/trends" },
    { label: t("links.recruitment"), href: "https://dsd2026-team-m2.github.io/m2-recruitment/" },
    { label: t("links.repo"), href: "https://github.com/DSD2026-Team-M2" },
  ];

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
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-[2rem]">{t("cta.title")}</h2>
        <ReadableText className="mt-4 max-w-2xl reading-lead" minWordsForBionic={12}>
          {t("cta.desc")}
        </ReadableText>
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
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{t("links.quickTitle")}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-sm">
        <div className="grid gap-3">
          {items.map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
              <p className="mt-2 break-words text-sm leading-6 text-slate-700">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
