import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'

// The profile form's save button, in either language. Its label changes with the language.
function profileSaveButton(page: Page) {
  return page.getByRole('button', { name: /^(Save changes|保存更改)$/ })
}

// The save bar, shown while the form has unsaved changes, in either language.
function unsavedBar(page: Page) {
  return page.getByRole('status').filter({ hasText: /Unsaved changes|有未保存的更改/ })
}

// Saves the profile form and waits until the save bar has closed, so the next reload sees the save.
// The button itself is not the signal: while it saves, its name is empty and it briefly matches nothing.
export async function saveProfileForm(page: Page): Promise<void> {
  await profileSaveButton(page).click()
  await expect(unsavedBar(page)).toBeHidden()
  await page.waitForLoadState('networkidle')
}
