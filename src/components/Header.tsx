import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { BionicReadingToggle } from "./BionicReadingToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { assetUrl } from "../utils/assetUrl";

type HeaderProps = {
  activeSection: string;
};

export function Header({ activeSection }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const teamLogoSrc = assetUrl("images/logos/team-logo.png");
  const isEnglish = (i18n.resolvedLanguage ?? i18n.language).startsWith("en");

  useEffect(() => {
    const onScroll = (): void => {
      setIsScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [activeSection]);

  const navItems = [
    { label: t("nav.about"), href: "#about", id: "about" },
    { label: t("nav.work"), href: "#work", id: "work" },
    { label: t("nav.structure"), href: "#structure", id: "structure" },
    { label: t("nav.workflow"), href: "#workflow", id: "workflow" },
    { label: t("nav.join"), href: "#join", id: "join" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition ${
        isScrolled
          ? "border-white/60 bg-white/50 shadow-[0_14px_34px_rgba(148,163,184,0.16)]"
          : "border-transparent bg-white/24"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4">
          <a href="#intro" className="flex min-w-0 items-center gap-3">
            <img
              src={teamLogoSrc}
              alt="DSD2026-M2 team logo"
              className="h-10 w-10 flex-none rounded-full border border-white/70 object-cover shadow-sm"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                {t("nav.brandSubtitle")}
              </p>
              <p className="truncate text-base font-semibold text-slate-950">{t("nav.brandTitle")}</p>
            </div>
          </a>

          <nav className="hidden items-center gap-2 lg:flex" aria-label={t("nav.primaryAria")}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`section-link ${activeSection === item.id ? "section-link-active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <BionicReadingToggle />
            <span className="text-sm text-slate-500">{t("nav.language")}</span>
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            className="inline-flex rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 lg:hidden"
            aria-label={t("nav.toggleMenu")}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {t("nav.menu")}
          </button>
        </div>

        {isMenuOpen ? (
          <div className="border-t border-slate-200 py-4 lg:hidden">
            <nav className="flex flex-col gap-2" aria-label={t("nav.mobileAria")}>
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`section-link ${activeSection === item.id ? "section-link-active" : ""}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {isEnglish ? (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <BionicReadingToggle />
              </div>
            ) : null}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-slate-500">{t("nav.language")}</span>
              <LanguageSwitcher />
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
