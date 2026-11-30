import { fireEvent, render, screen } from '@testing-library/react'
import { LocaleToggle } from 'components/preferences/LocaleToggle'
import { STORAGE_KEY } from 'const/storage-keys'
import { i18next } from 'providers/i18n-config'
import { afterEach, expect, it } from 'vitest'

afterEach(async () => {
  await i18next.changeLanguage('en')
  localStorage.clear()
})

it('switches to zh-CN, flips aria-pressed, and stores the choice', () => {
  render(<LocaleToggle />)
  const english = screen.getByRole('button', { name: 'English' })
  const chinese = screen.getByRole('button', { name: '简体中文' })
  expect(english.getAttribute('aria-pressed')).toBe('true')

  fireEvent.click(chinese)

  expect(i18next.language).toBe('zh-CN')
  expect(document.documentElement.lang).toBe('zh-CN')
  expect(chinese.getAttribute('aria-pressed')).toBe('true')
  expect(english.getAttribute('aria-pressed')).toBe('false')
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY.LOCALE) ?? 'null')).toBe('zh-CN')
})
