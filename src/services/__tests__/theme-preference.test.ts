import { STORAGE_KEY } from 'const/storage-keys'
import { DEFAULT_THEME, THEME_CLASS } from 'const/theme'
import { applyTheme, readStoredTheme, writeStoredTheme } from 'services/theme-preference'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('services/logger', () => ({
  logger: { warn: vi.fn() },
}))

describe('readStoredTheme', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('returns the theme the user saved', () => {
    writeStoredTheme('light')
    expect(readStoredTheme()).toBe('light')
  })

  it('falls back to the default theme when nothing is saved', () => {
    expect(readStoredTheme()).toBe(DEFAULT_THEME)
  })

  it('falls back to the default theme when the stored value is not a known theme', () => {
    window.localStorage.setItem(STORAGE_KEY.THEME, JSON.stringify('purple'))
    expect(readStoredTheme()).toBe(DEFAULT_THEME)
  })
})

describe('applyTheme', () => {
  it('adds the dark class for the dark theme and removes it for the light theme', () => {
    const root = document.createElement('html')
    applyTheme(root, 'dark')
    expect(root.classList.contains(THEME_CLASS)).toBe(true)
    applyTheme(root, 'light')
    expect(root.classList.contains(THEME_CLASS)).toBe(false)
  })
})
