import { expect, test } from '@playwright/test'
import { ROUTE } from 'const/routes'
import { OWNER_STATE_PATH } from './fixtures/accounts'

test.use({ storageState: OWNER_STATE_PATH })

// Read only: opens the onboarding page and checks that the Profile step is shown. Nothing is saved.
test('the owner opens onboarding and sees the Profile step', async ({ page }) => {
  await page.goto(ROUTE.ONBOARDING)
  await expect(page.getByRole('heading', { level: 1, name: 'Your organization' })).toBeVisible()
  await expect(page.getByLabel('Organization name')).toBeVisible()
  await expect(page.getByLabel('Website')).toBeVisible()
})
