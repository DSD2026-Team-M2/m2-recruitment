import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { CTABox } from "./components/CTABox";
import { FitTabs } from "./components/FitTabs";
import { Header } from "./components/Header";
import { InfoCard } from "./components/InfoCard";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { ReadableText } from "./components/ReadableText";
import { RevealOnScroll } from "./components/RevealOnScroll";
import { RoleCard } from "./components/RoleCard";
import { SectionTitle } from "./components/SectionTitle";
import { WorkflowTimeline } from "./components/WorkflowTimeline";
import { useActiveSection } from "./hooks/useActiveSection";
import { assetUrl } from "./utils/assetUrl";

const SECTION_IDS = [
  "intro",
  "about",
  "system",
  "work",
  "structure",
  "workflow",
  "fit",
  "benefits",
  "join",
] as const;

function App() {
  const { t, i18n } = useTranslation();
  const activeSection = useActiveSection([...SECTION_IDS]);
  const externalLinks = [
    { label: t("links.portal"), href: "https://dsd2026-team-m2.github.io/project-portal/" },
    { label: t("links.mainPage"), href: "https://dsd2026-team-m2.github.io/project-main-web/#/p/p-001/trends" },
    { label: t("links.recruitment"), href: "https://dsd2026-team-m2.github.io/m2-recruitment/" },
    { label: t("links.repo"), href: "https://github.com/DSD2026-Team-M2" },
  ];
  const footerLogos = [
    {
      src: assetUrl("images/logos/team-logo.png"),
      alt: "DSD2026-M2 team logo",
      label: "DSD2026-M2",
      featured: true,
    },
    {
      src: assetUrl("images/logos/jlu-logo.webp"),
      alt: "Jilin University logo",
      label: "JLU",
      featured: false,
    },
    {
      src: assetUrl("images/logos/utad-logo.jpg"),
      alt: "UTAD logo",
      label: "UTAD",
      featured: false,
    },
  ];

  useEffect(() => {
    document.title = t("meta.title");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("meta.description"));
    }
  }, [i18n.language, t]);

  const aboutCards = [
    { title: t("about.card1Title"), description: t("about.card1Desc") },
    { title: t("about.card2Title"), description: t("about.card2Desc") },
    { title: t("about.card3Title"), description: t("about.card3Desc") },
  ];

  const workCards = [
    { title: t("work.card1Title"), description: t("work.card1Desc") },
    { title: t("work.card2Title"), description: t("work.card2Desc") },
    { title: t("work.card3Title"), description: t("work.card3Desc") },
    { title: t("work.card4Title"), description: t("work.card4Desc") },
  ];

  const roles = [
    { title: t("structure.pmTitle"), description: t("structure.pmDesc"), badge: "PM" },
    { title: t("structure.vpmTitle"), description: t("structure.vpmDesc"), badge: "VPM" },
    { title: t("structure.architectTitle"), description: t("structure.architectDesc"), badge: "ARCH" },
    { title: t("structure.devPtTitle"), description: t("structure.devPtDesc"), badge: "PT" },
    { title: t("structure.devCnTitle"), description: t("structure.devCnDesc"), badge: "CN" },
  ];

  const benefitColumns = [
    [t("benefits.left1"), t("benefits.left2"), t("benefits.left3"), t("benefits.left4")],
    [t("benefits.right1"), t("benefits.right2"), t("benefits.right3"), t("benefits.right4")],
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      <Header activeSection={activeSection} />

      <main className="mx-auto flex max-w-6xl flex-col gap-7 px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <RevealOnScroll as="section" id="intro" className="section-shell overflow-hidden p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr] lg:items-start">
            <div className="space-y-5">
              <span className="chip border-blue-200 bg-blue-50 text-blue-700">{t("intro.badge")}</span>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  {t("intro.title")}
                </h1>
                <ReadableText className="max-w-2xl reading-lead" minWordsForBionic={12}>
                  {t("intro.p1")}
                </ReadableText>
                <div className="highlight-panel max-w-2xl px-5 py-4">
                  <ReadableText className="reading-body sm:text-[1.02rem]" minWordsForBionic={12}>
                    {t("intro.p2")}
                  </ReadableText>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[t("intro.chip1"), t("intro.chip2"), t("intro.chip3"), t("intro.chip4")].map((item, index) => (
                  <div
                    key={item}
                    className="glass-panel rounded-2xl p-4 transition delay-75 duration-300 hover:-translate-y-1"
                    style={{ transitionDelay: `${index * 60}ms` }}
                  >
                    <p className="text-sm font-medium leading-6 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-white/70 bg-white/72 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {t("links.quickTitle")}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-2">
                  {externalLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="about" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("about.title")} description={t("about.lead")} />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {aboutCards.map((card, index) => (
              <InfoCard key={card.title} title={card.title} description={card.description} delay={index * 70} />
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="system" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("system.title")} description={t("system.lead")} />
          <ArchitectureDiagram />
        </RevealOnScroll>

        <RevealOnScroll as="section" id="work" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("work.title")} description={t("work.lead")} />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {workCards.map((card, index) => (
              <InfoCard key={card.title} title={card.title} description={card.description} delay={index * 70} />
            ))}
          </div>
          <div className="highlight-panel mt-6 border-dashed px-4 py-4">
            <ReadableText className="reading-note" minWordsForBionic={12}>
              {t("work.footnote")}
            </ReadableText>
          </div>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="structure" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("structure.title")} description={t("structure.lead")} />
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {roles.map((role, index) => (
                <RoleCard
                  key={role.title}
                  title={role.title}
                  description={role.description}
                  badge={role.badge}
                  delay={index * 60}
                />
              ))}
            </div>
            <div className="glass-panel rounded-3xl p-5">
              <div className="glass-panel rounded-2xl p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {t("structure.cultureTitle")}
                </p>
                <ReadableText className="mt-3 reading-body sm:text-[1.02rem]" minWordsForBionic={12}>
                  {t("structure.extra")}
                </ReadableText>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="chip">{t("structure.tag1")}</span>
                  <span className="chip">{t("structure.tag2")}</span>
                  <span className="chip">{t("structure.tag3")}</span>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-500">{t("structure.caption")}</p>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="workflow" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("workflow.title")} description={t("workflow.lead")} />
          <WorkflowTimeline />
          <div className="mt-6 flex flex-wrap gap-2">
            {[t("workflow.tag1"), t("workflow.tag2"), t("workflow.tag3"), t("workflow.tag4"), t("workflow.tag5")].map(
              (tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ),
            )}
          </div>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="fit" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("fit.title")} description={t("fit.lead")} />
          <FitTabs />
          <ReadableText className="mt-6 reading-note" minWordsForBionic={12}>
            {t("fit.footnote")}
          </ReadableText>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="benefits" className="section-shell p-6 sm:p-8">
          <SectionTitle title={t("benefits.title")} description={t("benefits.lead")} />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {benefitColumns.map((column, columnIndex) => (
              <div key={columnIndex} className="glass-panel rounded-3xl p-5">
                <ul className="space-y-3">
                  {column.map((item) => (
                    <li
                      key={item}
                      className="glass-panel flex items-start gap-3 rounded-2xl px-4 py-3 text-sm text-slate-700"
                    >
                      <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-teal-600" />
                      <ReadableText as="span" className="reading-body" minWordsForBionic={12}>
                        {item}
                      </ReadableText>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="highlight-panel mt-6 border-blue-100 px-4 py-4">
            <ReadableText className="reading-body sm:text-[1.02rem]" minWordsForBionic={12}>
              {t("benefits.closing")}
            </ReadableText>
          </div>
        </RevealOnScroll>

        <RevealOnScroll as="section" id="join" className="section-shell p-6 sm:p-8">
          <CTABox />
        </RevealOnScroll>
      </main>

      <footer className="border-t border-white/45 bg-white/28 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="space-y-4">
            <div>
              <p className="text-base font-semibold text-slate-900">{t("footer.title")}</p>
              <p className="mt-1 text-sm text-slate-500">{t("footer.subtitle")}</p>
            </div>
            <div className="grid max-w-md grid-cols-2 gap-3">
              {footerLogos.map((logo) => (
                <div
                  key={logo.label}
                  className={`flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-3 py-2 shadow-sm ${
                    logo.featured ? "col-span-2" : ""
                  }`}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-8 w-8 rounded-md bg-white p-0.5 object-contain"
                  />
                  <span className="text-sm font-medium text-slate-700">{logo.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:gap-6">
            <span>{t("footer.maintained")}</span>
            <span>{t("footer.copyright")}</span>
            <div className="flex items-center gap-3">
              <span>{t("footer.language")}</span>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
