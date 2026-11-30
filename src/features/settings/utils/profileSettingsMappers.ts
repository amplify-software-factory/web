import type { Locale } from 'const/locale'
import type { Theme } from 'const/theme'

export function languageToBackend(locale: Locale): string {
  return locale === 'zh-CN' ? 'zh-Hans' : 'en'
}

export function languageFromBackend(value: string | null | undefined, fallback: Locale): Locale {
  if (value === 'zh-Hans') {
    return 'zh-CN'
  }
  return value === 'en' ? 'en' : fallback
}

export function themeToBackend(theme: Theme): 'DARK' | 'LIGHT' {
  return theme === 'dark' ? 'DARK' : 'LIGHT'
}

export function themeFromBackend(value: string | null | undefined, fallback: Theme): Theme {
  if (value === 'DARK') {
    return 'dark'
  }
  return value === 'LIGHT' ? 'light' : fallback
}
