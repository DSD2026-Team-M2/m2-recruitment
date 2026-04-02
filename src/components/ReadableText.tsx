import type { ElementType } from "react";
import { useTranslation } from "react-i18next";
import { textVide } from "text-vide";

import { useReadingPreferences } from "../contexts/ReadingPreferencesContext";

type ReadableTextProps = {
  as?: ElementType;
  children: string;
  className?: string;
  enableBionic?: boolean;
  minWordsForBionic?: number;
};

function joinClassNames(...values: Array<string | undefined>): string {
  return values.filter(Boolean).join(" ");
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function ReadableText({
  as: Component = "p",
  children,
  className,
  enableBionic = true,
  minWordsForBionic = 16,
}: ReadableTextProps) {
  const { i18n } = useTranslation();
  const { isBionicEnabled } = useReadingPreferences();
  const activeLanguage = i18n.resolvedLanguage ?? i18n.language;
  const isEnglish = activeLanguage.startsWith("en");
  const shouldApplyBionic =
    enableBionic && isEnglish && isBionicEnabled && countWords(children) >= minWordsForBionic;

  if (shouldApplyBionic) {
    const highlightedText = textVide(children, {
      sep: ['<span class="bionic-focus">', "</span>"],
    });

    return (
      <Component
        className={joinClassNames("reading-text bionic-text", className)}
        dangerouslySetInnerHTML={{ __html: highlightedText }}
      />
    );
  }

  return <Component className={joinClassNames("reading-text", className)}>{children}</Component>;
}
