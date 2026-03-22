import { useDeferredValue, useState } from "react";
import { useTranslation } from "react-i18next";

type FitItem = {
  key: string;
  label: string;
  description: string;
};

export function FitTabs() {
  const { t } = useTranslation();
  const items: FitItem[] = [
    { key: "frontend", label: t("fit.tab1"), description: t("fit.tab1Desc") },
    { key: "data", label: t("fit.tab2"), description: t("fit.tab2Desc") },
    { key: "graphics", label: t("fit.tab3"), description: t("fit.tab3Desc") },
    { key: "api", label: t("fit.tab4"), description: t("fit.tab4Desc") },
    { key: "ui", label: t("fit.tab5"), description: t("fit.tab5Desc") },
    { key: "coordination", label: t("fit.tab6"), description: t("fit.tab6Desc") },
  ];
  const [activeKey, setActiveKey] = useState(items[0]?.key ?? "frontend");
  const deferredActiveKey = useDeferredValue(activeKey);
  const activeItem = items.find((item) => item.key === deferredActiveKey) ?? items[0];

  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isActive = item.key === activeKey;

          return (
            <button
              key={item.key}
              type="button"
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
              }`}
              aria-pressed={isActive}
              onClick={() => setActiveKey(item.key)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeItem.key}
        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition duration-300 motion-reduce:transition-none"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{activeItem.label}</p>
        <p className="mt-3 text-base leading-7 text-slate-700">{activeItem.description}</p>
      </div>
    </div>
  );
}
