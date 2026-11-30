import { expect, test } from '@playwright/test'
import { ROUTE } from 'const/routes'
import { OWNER_STATE_PATH } from './fixtures/accounts'
import { saveProfileForm } from './fixtures/profile-form'

test.use({ storageState: OWNER_STATE_PATH })

// Changes the name, then sets it back, so the account ends as it started, even when an assertion fails.
test('a changed full name saves, survives a reload, and is set back', async ({ page }) => {
  await page.goto(ROUTE.SETTINGS_PROFILE)
  const name = page.getByLabel('Full name', { exact: true })
  const original = await name.inputValue()
  const edited = `${original.slice(0, 44)} e2e`
  try {
    await name.fill(edited)
    await saveProfileForm(page)
    await page.reload()
    await expect(name).toHaveValue(edited)
  } finally {
    await page.goto(ROUTE.SETTINGS_PROFILE)
    if ((await name.inputValue()) !== original) {
      await name.fill(original)
      await saveProfileForm(page)
      await page.reload()
      await expect(name).toHaveValue(original)
    }
  }
})
