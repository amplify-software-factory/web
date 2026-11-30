import { DEFAULT_LOCALE, LOCALES, type Locale } from 'const/locale'
import { STORAGE_KEY } from 'const/storage-keys'
import { i18next } from 'providers/i18n-config'
import { readStorageItem, writeStorageItem } from 'services/browser-storage'
import { logger } from 'services/logger'

export function readStoredLocale(): Locale {
  const result = readStorageItem(STORAGE_KEY.LOCALE)
  if (!result.success) {
    return DEFAULT_LOCALE
  }
  const stored = result.data
  return LOCALES.find((locale) => locale === stored) ?? DEFAULT_LOCALE
}

function writeStoredLocale(locale: Locale): void {
  const result = writeStorageItem(STORAGE_KEY.LOCALE, locale)
  if (!result.success) {
    logger.warn('Language preference was not saved', { reason: result.error })
  }
}

export function applyLocale(locale: Locale): void {
  document.documentElement.lang = locale
  writeStoredLocale(locale)
  void i18next.changeLanguage(locale)
}
