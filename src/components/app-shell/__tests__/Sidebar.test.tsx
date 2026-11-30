import { render, screen } from '@testing-library/react'
import { Sidebar } from 'components/app-shell/Sidebar'
import { navGroupsConfig } from 'config/nav-config'
import { i18next } from 'providers/i18n-config'
import { afterEach, expect, it } from 'vitest'

// The test reads the registration list, so it holds for whichever pages the product registers.
const ITEMS = navGroupsConfig.flatMap((group) => group.items)
const FIRST = ITEMS[0]
const LAST = ITEMS[ITEMS.length - 1]

afterEach(async () => {
  await i18next.changeLanguage('en')
})

it('renders the sidebar in English and marks the active page', () => {
  render(<Sidebar pathname={LAST.href} />)
  expect(screen.getByRole('navigation', { name: 'Pages' })).toBeTruthy()
  const current = screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page')
  expect(current.map((link) => link.getAttribute('href'))).toEqual([LAST.href])
})

it('renders the sidebar in zh-CN after the language changes', async () => {
  await i18next.changeLanguage('zh-CN')
  render(<Sidebar pathname={FIRST.href} />)
  expect(screen.getByRole('navigation', { name: '页面' })).toBeTruthy()
  expect(screen.getByText(i18next.t(FIRST.labelKey))).toBeTruthy()
})
