import { expect, test } from '@playwright/test'
import { ROUTE } from 'const/routes'
import { OWNER_STATE_PATH } from './fixtures/accounts'

test.use({ storageState: OWNER_STATE_PATH })

// Stops at validation: an invalid email is refused in the form, so no invitation is sent.
test('the owner sees the team list and an invalid invite email is refused before sending', async ({
  page,
}) => {
  await page.goto(ROUTE.SETTINGS_MEMBERS)
  await expect(page.getByRole('heading', { name: 'Team member accounts' })).toBeVisible()
  await page.getByLabel('Full name', { exact: true }).fill('E2E Check')
  await page.getByLabel('Work email', { exact: true }).fill('not-an-email')
  await page.getByRole('button', { exact: true, name: 'Invite new member' }).click()
  await expect(page.getByText('Enter a valid email address.', { exact: true })).toBeVisible()
})
