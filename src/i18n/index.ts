import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import zhCN from "./locales/zh-CN.json";
import en from "./locales/en.json";
import pt from "./locales/pt.json";

import {
  applyDocumentLanguage,
  detectInitialLanguage,
  persistLanguage,
  SUPPORTED_LANGUAGES,
  type SupportedLanguage,
} from "./language";

const initialLanguage = detectInitialLanguage();

const resources = {
  "zh-CN": {
    translation: zhCN,
  },
  en: {
    translation: en,
  },
  pt: {
    translation: pt,
  },
} as const;

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: "en",
  supportedLngs: [...SUPPORTED_LANGUAGES],
  interpolation: {
    // React 默认会做转义，这里通常设为 false
    escapeValue: false,
  },
});

applyDocumentLanguage(initialLanguage);

i18n.on("languageChanged", (language) => {
  applyDocumentLanguage(language as SupportedLanguage);
});

/**
 * 给语言切换器调用的辅助函数。
 * 这样就不用在组件里重复写 changeLanguage + localStorage + html lang 逻辑。
 */
export async function changeAppLanguage(language: SupportedLanguage): Promise<void> {
  await i18n.changeLanguage(language);
  persistLanguage(language);
  applyDocumentLanguage(language);
}

export default i18n;
