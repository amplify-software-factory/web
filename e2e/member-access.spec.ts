import { expect, test } from '@playwright/test'
import { ROUTE } from 'const/routes'
import { MEMBER_STATE_PATH } from './fixtures/accounts'

test.use({ storageState: MEMBER_STATE_PATH })

test('a member does not see the admin-only settings pages in the menu', async ({ page }) => {
  await page.goto(ROUTE.SETTINGS_PROFILE)
  await expect(page.locator(`a[href="${ROUTE.SETTINGS_ROLES}"]`)).toHaveCount(0)
  await expect(page.locator(`a[href="${ROUTE.SETTINGS_DANGER_ZONE}"]`)).toHaveCount(0)
})

test('a member on the members page cannot invite anyone', async ({ page }) => {
  await page.goto(ROUTE.SETTINGS_MEMBERS)
  await expect(page.getByRole('button', { exact: true, name: 'Invite new member' })).toBeHidden()
})
