import { STORAGE_KEY } from 'const/storage-keys'
import { DEFAULT_THEME, THEME_CLASS, type Theme } from 'const/theme'
import { readStorageItem, writeStorageItem } from 'services/browser-storage'
import { logger } from 'services/logger'

export function readStoredTheme(): Theme {
  const result = readStorageItem(STORAGE_KEY.THEME)
  if (!result.success) {
    return DEFAULT_THEME
  }
  return result.data === 'light' || result.data === 'dark' ? result.data : DEFAULT_THEME
}

export function writeStoredTheme(theme: Theme): void {
  const result = writeStorageItem(STORAGE_KEY.THEME, theme)
  if (!result.success) {
    logger.warn('Theme preference was not saved', { reason: result.error })
  }
}

export function applyTheme(root: HTMLElement, theme: Theme): void {
  root.classList.toggle(THEME_CLASS, theme === 'dark')
}
