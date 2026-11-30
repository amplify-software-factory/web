import { expect, test } from '@playwright/test'
import { ROUTE } from 'const/routes'
import { ownerAccount, signInThroughForm } from './fixtures/accounts'

test.use({ storageState: { cookies: [], origins: [] } })

test('the owner signs in, signs out, and a protected page then asks for sign-in again', async ({
  page,
}) => {
  await signInThroughForm(page, ownerAccount())
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { exact: true, name: 'Log out' }).click()
  await expect(page).toHaveURL(/\/signin/, { timeout: 15_000 })
  await page.goto(ROUTE.SETTINGS_PROFILE)
  await expect(page).toHaveURL(/\/signin\?next=/)
})
