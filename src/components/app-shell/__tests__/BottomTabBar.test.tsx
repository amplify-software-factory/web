import { render, screen } from '@testing-library/react'
import { BottomTabBar } from 'components/app-shell/BottomTabBar'
import { tabBarConfig } from 'config/nav-config'
import { i18next } from 'providers/i18n-config'
import { expect, it } from 'vitest'

const FIRST = tabBarConfig[0]
const LAST = tabBarConfig[tabBarConfig.length - 1]

it('marks the tab bar item whose active paths contain the pathname', () => {
  render(<BottomTabBar pathname={LAST.activePaths[0]} />)
  expect(
    screen.getByRole('link', { name: i18next.t(LAST.labelKey) }).getAttribute('aria-current'),
  ).toBe('page')
  expect(
    screen.getByRole('link', { name: i18next.t(FIRST.labelKey) }).getAttribute('aria-current'),
  ).toBeNull()
})
