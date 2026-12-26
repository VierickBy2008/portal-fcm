export type LocaleCode =
  | "es"
  | "en"
  | "pt"
  | "fr"
  | "de"
  | "it"
  | "qu"
  | "ay"
  | "ar"
  | "zh-CN"
  | "ja"
  | "ko"
  | "ru"
  | "hi"
  | "nl"
  | "ca";

export interface IdiomaPortal {
  code: LocaleCode;
  short: string;
  label: string;
  native: string;
  rtl?: boolean;
  /** Etiqueta BCP-47 para formateo de fechas Intl */
  intlLocale: string;
}

export const IDIOMAS_PORTAL: IdiomaPortal[] = [
  { code: "es", short: "ES", label: "Español", native: "Español", intlLocale: "es-PE" },
  { code: "en", short: "EN", label: "Inglés", native: "English", intlLocale: "en-US" },
  { code: "de", short: "DE", label: "Alemán", native: "Deutsch", intlLocale: "de-DE" },
  { code: "qu", short: "QU", label: "Quechua", native: "Runasimi", intlLocale: "es-PE" },
  { code: "pt", short: "PT", label: "Portugués", native: "Português", intlLocale: "pt-BR" },
  { code: "fr", short: "FR", label: "Francés", native: "Français", intlLocale: "fr-FR" },
  { code: "ar", short: "AR", label: "Árabe", native: "العربية", rtl: true, intlLocale: "ar" },
  { code: "it", short: "IT", label: "Italiano", native: "Italiano", intlLocale: "it-IT" },
  { code: "zh-CN", short: "ZH", label: "Chino", native: "中文 (简体)", intlLocale: "zh-CN" },
  { code: "ja", short: "JA", label: "Japonés", native: "日本語", intlLocale: "ja-JP" },
  { code: "ko", short: "KO", label: "Coreano", native: "한국어", intlLocale: "ko-KR" },
  { code: "ru", short: "RU", label: "Ruso", native: "Русский", intlLocale: "ru-RU" },
  { code: "ay", short: "AY", label: "Aimara", native: "Aymar aru", intlLocale: "es-PE" },
  { code: "hi", short: "HI", label: "Hindi", native: "हिन्दी", intlLocale: "hi-IN" },
  { code: "nl", short: "NL", label: "Neerlandés", native: "Nederlands", intlLocale: "nl-NL" },
  { code: "ca", short: "CA", label: "Catalán", native: "Català", intlLocale: "ca-ES" },
];

export const DEFAULT_LOCALE: LocaleCode = "es";
export const LOCALE_STORAGE_KEY = "mathub_portal_lang";
export const LOCALE_COOKIE_KEY = "mathub_lang";

export const VALID_LOCALES = new Set<LocaleCode>(IDIOMAS_PORTAL.map((i) => i.code));

export function isValidLocale(code: unknown): code is LocaleCode {
  return typeof code === "string" && VALID_LOCALES.has(code as LocaleCode);
}

export function getLocaleMeta(code: LocaleCode): IdiomaPortal {
  return IDIOMAS_PORTAL.find((i) => i.code === code) || IDIOMAS_PORTAL[0];
}

export function getLocaleDisplayName(code: LocaleCode): string {
  const meta = getLocaleMeta(code);
  return `${meta.native} (${meta.label})`;
}
