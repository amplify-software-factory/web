import { AuthError, authErrorCodeOf, toAuthError } from 'api/auth-error'
import {
  autoSignIn,
  confirmSignIn as cognitoConfirmSignIn,
  confirmSignUp as cognitoConfirmSignUp,
  resendSignUpCode as cognitoResendSignUpCode,
  signIn as cognitoSignIn,
  signOut as cognitoSignOut,
  signUp as cognitoSignUp,
  updatePassword as cognitoUpdatePassword,
  confirmResetPassword,
  fetchAuthSession,
  resetPassword,
} from 'aws-amplify/auth'
import { logger } from 'services/logger'
import { clearSignedInBrowserData } from 'services/signed-in-browser-data'
// Step names follow Amplify's, so a reader can match them to the Cognito docs. `DONE` means the call
// finished with nothing left to do. Every other Amplify step throws `UNSUPPORTED_SIGN_IN_STEP` in `signIn`.
export type ConfirmSignUpStep = 'DONE' | 'SIGN_IN_REQUIRED'

export type ExistingAccountOutcome = 'NEEDS_CONFIRMATION' | 'SIGN_IN_FAILED' | 'SIGNED_IN'

export type SignInStep = 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED' | 'CONFIRM_SIGN_UP' | 'DONE'

function toSignInStep(signInStep: string): SignInStep {
  switch (signInStep) {
    case 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED':
    case 'CONFIRM_SIGN_UP':
    case 'DONE':
      return signInStep
    // TODO: MFA challenges (TOTP, SMS, email code) are deferred. When MFA ships, handle their steps here.
    default:
      logger.warn('sign-in returned a step this app does not handle', { signInStep })
      throw new AuthError('UNSUPPORTED_SIGN_IN_STEP')
  }
}

async function attemptSignIn(email: string, password: string): Promise<SignInStep> {
  const { nextStep } = await cognitoSignIn({ password, username: email })
  return toSignInStep(nextStep.signInStep)
}

function isAlreadyAuthenticatedError(error: unknown): boolean {
  return error instanceof Error && error.name === 'UserAlreadyAuthenticatedException'
}

async function sendConfirmationCode(email: string): Promise<void> {
  try {
    await cognitoResendSignUpCode({ username: email })
  } catch {
    logger.warn('could not send a confirmation code')
  }
}

export async function signUp(email: string, password: string): Promise<void> {
  try {
    await cognitoSignUp({
      // No `email` attribute: the app client may not write it (backend user-pool-config.ts), and Cognito copies
      // it from the username because the pool signs in by email.
      options: { autoSignIn: true, userAttributes: {} },
      password,
      username: email,
    })
  } catch (error) {
    throw toAuthError(error, 'signUp')
  }
}

export async function confirmSignUp(email: string, code: string): Promise<ConfirmSignUpStep> {
  try {
    const { isSignUpComplete, nextStep } = await cognitoConfirmSignUp({
      confirmationCode: code,
      username: email,
    })

    if (!isSignUpComplete || nextStep.signUpStep !== 'COMPLETE_AUTO_SIGN_IN') {
      return 'SIGN_IN_REQUIRED'
    }

    const { isSignedIn } = await autoSignIn()
    return isSignedIn ? 'DONE' : 'SIGN_IN_REQUIRED'
  } catch (error) {
    throw toAuthError(error, 'confirmSignUp')
  }
}

export async function resendSignUpCode(email: string): Promise<void> {
  try {
    await cognitoResendSignUpCode({ username: email })
  } catch (error) {
    throw toAuthError(error, 'resendSignUpCode')
  }
}

// WARNING: `'CONFIRM_SIGN_UP'` means no code has been sent, and nothing about signing in sends one. A caller
// routing to the verify step on this result must call `resendSignUpCode` first. WARNING: this signs out a
// current user before one retry. The case that matters is a stale session, where Amplify still reads a
// user but the refresh token is dead. The retry is bounded to one attempt.
export async function signIn(email: string, password: string): Promise<SignInStep> {
  try {
    return await attemptSignIn(email, password)
  } catch (error) {
    if (!isAlreadyAuthenticatedError(error)) {
      throw toAuthError(error, 'signIn')
    }

    clearSignedInBrowserData()
    await cognitoSignOut()
    try {
      return await attemptSignIn(email, password)
    } catch (retryError) {
      throw toAuthError(retryError, 'signIn')
    }
  }
}

// Sets the password an invited member chooses. Only valid in the same page load as the `signIn` call that
// returned `CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED`, because Amplify keeps that challenge in memory.
export async function completeNewPassword(newPassword: string): Promise<void> {
  try {
    const { nextStep } = await cognitoConfirmSignIn({ challengeResponse: newPassword })
    if (toSignInStep(nextStep.signInStep) !== 'DONE') {
      throw new AuthError('UNSUPPORTED_SIGN_IN_STEP')
    }
  } catch (error) {
    throw toAuthError(error, 'confirmSignIn')
  }
}

// Decides what a sign-up that hit an existing email should do. The password must match before the account
// is treated as the user's own; a mismatch returns `SIGN_IN_FAILED` and reveals nothing new.
export async function resolveExistingAccount(
  email: string,
  password: string,
): Promise<ExistingAccountOutcome> {
  try {
    const step = await signIn(email, password)
    if (step === 'CONFIRM_SIGN_UP') {
      await sendConfirmationCode(email)
      return 'NEEDS_CONFIRMATION'
    }
    return step === 'DONE' ? 'SIGNED_IN' : 'SIGN_IN_FAILED'
  } catch (error) {
    if (authErrorCodeOf(error) === 'UNCONFIRMED_ACCOUNT') {
      await sendConfirmationCode(email)
      return 'NEEDS_CONFIRMATION'
    }
    return 'SIGN_IN_FAILED'
  }
}

// WARNING: never reveals whether the email has an account — Cognito's `PreventUserExistenceErrors` simulates
// delivery for an unknown one. Do not add an "email not found" branch.
export async function requestPasswordReset(email: string): Promise<void> {
  try {
    await resetPassword({ username: email })
  } catch (error) {
    throw toAuthError(error, 'requestPasswordReset')
  }
}

export async function confirmPasswordReset(
  email: string,
  code: string,
  newPassword: string,
): Promise<void> {
  try {
    await confirmResetPassword({ confirmationCode: code, newPassword, username: email })
  } catch (error) {
    throw toAuthError(error, 'confirmPasswordReset')
  }
}

export async function updatePassword(oldPassword: string, newPassword: string): Promise<void> {
  try {
    await cognitoUpdatePassword({ newPassword, oldPassword })
  } catch (error) {
    throw toAuthError(error, 'updatePassword')
  }
}

export type SessionState = 'ACTIVE' | 'ENDED'

// A forced refresh is the only call that asks Cognito whether the session still stands: a disabled account
// (removed or suspended member) or revoked tokens (signed out everywhere) answer NotAuthorizedException, and Amplify
// then clears the stored tokens and returns none. A network or service error throws, and the session is kept.
export async function refreshSession(): Promise<SessionState> {
  const { tokens } = await fetchAuthSession({ forceRefresh: true })
  return tokens ? 'ACTIVE' : 'ENDED'
}

// Ends the session on this device: Cognito revokes the refresh token and Amplify drops the stored tokens. The
// browser data tied to the signed-in user goes too, so the next account on this browser starts clean.
// `everywhere` revokes every refresh token of the user (Cognito GlobalSignOut), so every device signs out.
// WARNING: Amplify swallows a failed GlobalSignOut (offline) and still clears this device, so a failure is silent.
export interface SignOutInput {
  everywhere?: boolean
}

export async function signOut({ everywhere = false }: SignOutInput = {}): Promise<void> {
  try {
    await cognitoSignOut({ global: everywhere })
  } finally {
    clearSignedInBrowserData()
  }
}
