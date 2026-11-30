export const LOCALES = ['en', 'zh-CN'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'
export const LOCALE_LABEL: Record<Locale, string> = { en: 'EN', 'zh-CN': '中文' }
