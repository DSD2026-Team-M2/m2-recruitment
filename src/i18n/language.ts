export const SUPPORTED_LANGUAGES = ["zh-CN", "en", "pt"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_STORAGE_KEY = "m2-site-language";
export const DEFAULT_LANGUAGE: SupportedLanguage = "en";

/**
 * 把浏览器返回的语言标签归一化到我们站点支持的三种语言。
 * 例如：
 * - zh / zh-CN / zh-TW -> zh-CN
 * - en / en-US / en-GB -> en
 * - pt / pt-BR / pt-PT -> pt
 */
export function normalizeLanguage(input?: string | null): SupportedLanguage | null {
  if (!input) return null;

  const value = input.toLowerCase();

  if (value.startsWith("zh")) return "zh-CN";
  if (value.startsWith("en")) return "en";
  if (value.startsWith("pt")) return "pt";

  return null;
}

/**
 * 先读 localStorage 中用户手动设置的语言。
 */
export function getStoredLanguage(): SupportedLanguage | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return normalizeLanguage(raw);
  } catch {
    return null;
  }
}

/**
 * 从浏览器语言偏好中选择站点语言。
 * 优先读取 navigator.languages；没有时退回 navigator.language。
 */
export function getBrowserPreferredLanguage(): SupportedLanguage | null {
  if (typeof navigator === "undefined") return null;

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const candidate of candidates) {
    const normalized = normalizeLanguage(candidate);
    if (normalized) return normalized;
  }

  return null;
}

/**
 * 最终语言优先级：
 * 1. localStorage
 * 2. 浏览器语言偏好
 * 3. 默认英文
 */
export function detectInitialLanguage(): SupportedLanguage {
  return getStoredLanguage() ?? getBrowserPreferredLanguage() ?? DEFAULT_LANGUAGE;
}

export function persistLanguage(language: SupportedLanguage): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // 忽略存储失败
  }
}

export function applyDocumentLanguage(language: SupportedLanguage): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = language;
}