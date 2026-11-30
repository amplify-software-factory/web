import { projectConfig } from 'config/project-config'

// Every browser storage key. One format, `<prefix>.<kebab-subject>`. public/theme-init.js and
// public/locale-init.js run before the bundle loads, so they repeat the theme and locale keys.
const prefix = projectConfig.storagePrefix

export const STORAGE_KEY = {
  ACCOUNT_PROVISIONED: `${prefix}.account-provisioned`,
  AUTH_EMAIL_DRAFT: `${prefix}.auth-email-draft`,
  AUTH_LOCKOUT_OTP_RESEND: `${prefix}.auth-lockout-otp-resend`,
  AUTH_LOCKOUT_RESET_RESEND: `${prefix}.auth-lockout-reset-resend`,
  FOLDED_NAV_GROUPS: `${prefix}.folded-nav-groups`,
  LOCALE: `${prefix}.locale`,
  NAV_IDENTITY: `${prefix}.nav-identity`,
  RECENT_PAGES: `${prefix}.recent-pages`,
  SESSION_CHECKED_AT: `${prefix}.session-checked-at`,
  THEME: `${prefix}.theme`,
} as const
