import { render, screen } from '@testing-library/react'
import { AppHeader } from 'components/app-shell/AppHeader'
import { ROUTE } from 'const/routes'
import { i18next } from 'providers/i18n-config'
import { afterEach, expect, it } from 'vitest'

afterEach(async () => {
  await i18next.changeLanguage('en')
})

it('shows the translated nav title when the page passes a title key', async () => {
  await i18next.changeLanguage('zh-CN')
  render(<AppHeader pathname={ROUTE.SETTINGS_ROOT} title="Pages" titleKey="shell.pages" />)
  expect(screen.getByText('页面')).toBeTruthy()
  expect(screen.getByRole('link', { name: /^通知/ }).getAttribute('href')).toBe(ROUTE.NOTIFICATIONS)
})

it('shows the page title as given when no title key is passed', () => {
  render(<AppHeader pathname={`${ROUTE.SETTINGS_ROOT}/x`} title="Page not found" />)
  expect(screen.getByText('Page not found')).toBeTruthy()
})
