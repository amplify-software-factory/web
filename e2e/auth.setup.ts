import { test as setup } from '@playwright/test'
import {
  MEMBER_STATE_PATH,
  memberAccount,
  OWNER_STATE_PATH,
  ownerAccount,
  signInThroughForm,
} from './fixtures/accounts'

// Signs each test account in once and saves the session, so journeys start signed in.
setup('save the owner session', async ({ page }) => {
  await signInThroughForm(page, ownerAccount())
  await page.context().storageState({ path: OWNER_STATE_PATH })
})

setup('save the member session', async ({ page }) => {
  await signInThroughForm(page, memberAccount())
  await page.context().storageState({ path: MEMBER_STATE_PATH })
})
