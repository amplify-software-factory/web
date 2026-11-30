import type { AuthErrorCode } from 'api/auth-error'

// The copy key for each error code. A screen passes the key to `t`; the code itself is never shown.
export const AUTH_ERROR_KEYS: Record<AuthErrorCode, string> = {
  ACCOUNT_DISABLED: 'auth.errors.accountDisabled',
  ALREADY_CONFIRMED: 'auth.errors.alreadyConfirmed',
  CODE_MISMATCH: 'auth.errors.codeMismatch',
  DUPLICATE_EMAIL: 'auth.errors.duplicateEmail',
  EXPIRED_CODE: 'auth.errors.expiredCode',
  INCORRECT_CURRENT_PASSWORD: 'auth.errors.incorrectCurrentPassword',
  INVALID_CREDENTIALS: 'auth.errors.invalidCredentials',
  INVALID_INPUT: 'auth.errors.invalidInput',
  INVALID_PASSWORD: 'auth.errors.invalidPassword',
  NETWORK: 'auth.errors.network',
  TOO_MANY_ATTEMPTS: 'auth.errors.tooManyAttempts',
  UNCONFIRMED_ACCOUNT: 'auth.errors.unconfirmedAccount',
  UNKNOWN: 'auth.errors.unknown',
  UNSUPPORTED_SIGN_IN_STEP: 'auth.errors.unsupportedSignInStep',
}
