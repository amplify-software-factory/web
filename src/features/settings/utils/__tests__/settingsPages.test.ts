// @vitest-environment node
import { ROUTE } from 'const/routes'
import { canOpenSettingsPage, findSettingsPage } from 'features/settings/utils/settingsPages'
import { describe, expect, it } from 'vitest'

function pageAt(href: string) {
  const page = findSettingsPage(href)
  if (!page) {
    throw new Error(`no settings page at ${href}`)
  }
  return page
}

describe('canOpenSettingsPage', () => {
  it('opens a page without a minimum authority for everyone, even without an authority', () => {
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_PROFILE), null)).toBe(true)
  })

  it('hides an admin page from a member', () => {
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_ROLES), 'MEMBER')).toBe(false)
  })

  it('opens an admin page for an admin and for the owner', () => {
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_ROLES), 'ADMIN')).toBe(true)
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_ROLES), 'OWNER')).toBe(true)
  })

  it('opens the owner-only danger zone for the owner alone', () => {
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_DANGER_ZONE), 'ADMIN')).toBe(false)
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_DANGER_ZONE), 'OWNER')).toBe(true)
  })

  it('hides an admin page when the authority is unknown', () => {
    expect(canOpenSettingsPage(pageAt(ROUTE.SETTINGS_ROLES), null)).toBe(false)
  })
})
