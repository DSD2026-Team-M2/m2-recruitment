import { useTranslation } from "react-i18next";

import { ReadableText } from "./ReadableText";

export function WorkflowTimeline() {
  const { t } = useTranslation();

  const steps = [
    { title: t("workflow.step1Title"), description: t("workflow.step1Desc") },
    { title: t("workflow.step2Title"), description: t("workflow.step2Desc") },
    { title: t("workflow.step3Title"), description: t("workflow.step3Desc") },
    { title: t("workflow.step4Title"), description: t("workflow.step4Desc") },
  ];

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-4">
      {steps.map((step, index) => (
        <article
          key={step.title}
          className="card-hover relative rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
              {index + 1}
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-950">{step.title}</h3>
          <ReadableText className="mt-3 reading-body">{step.description}</ReadableText>
        </article>
      ))}
    </div>
  );
}
