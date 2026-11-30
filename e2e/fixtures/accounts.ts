import type { Page } from '@playwright/test'
import { ROUTE } from 'const/routes'

// Test accounts come from web/.env, passed in by `pnpm test:e2e`. Errors name the variable, never its value.
export interface TestAccount {
  email: string
  password: string
}

export const OWNER_STATE_PATH = 'e2e/.auth/owner.json'
export const MEMBER_STATE_PATH = 'e2e/.auth/member.json'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`${name} is not set. Add it to web/.env (see .env.example).`)
  }
  return value
}

export function ownerAccount(): TestAccount {
  return {
    email: requireEnv('EMAIL_OWNER_ACCOUNT'),
    password: requireEnv('PASSWORD_OWNER_ACCOUNT'),
  }
}

export function memberAccount(): TestAccount {
  return {
    email: requireEnv('EMAIL_MEMBER_ACCOUNT'),
    password: requireEnv('PASSWORD_MEMBER_ACCOUNT'),
  }
}

// Fills the sign-in form on the current page and waits until the app has left it.
export async function submitSignInForm(page: Page, account: TestAccount): Promise<void> {
  await page.getByLabel('Email address').fill(account.email)
  await page.getByLabel('Password', { exact: true }).fill(account.password)
  await page.getByRole('button', { exact: true, name: 'Sign in' }).click()
  await page.waitForURL((url) => !url.pathname.startsWith(ROUTE.SIGN_IN), { timeout: 30_000 })
}

export async function signInThroughForm(page: Page, account: TestAccount): Promise<void> {
  await page.goto(ROUTE.SIGN_IN)
  await submitSignInForm(page, account)
}
