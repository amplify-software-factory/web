import { expect, test } from '@playwright/test'
import { ROUTE } from 'const/routes'
import { ownerAccount, submitSignInForm } from './fixtures/accounts'

test.use({ storageState: { cookies: [], origins: [] } })

test('a signed-out visitor goes to sign in, then returns to the page they asked for', async ({
  page,
}) => {
  await page.goto(ROUTE.SETTINGS_PROFILE)
  await expect(page).toHaveURL(/\/signin\?next=/)
  await submitSignInForm(page, ownerAccount())
  await expect(page).toHaveURL(new RegExp(`${ROUTE.SETTINGS_PROFILE}$`))
})
