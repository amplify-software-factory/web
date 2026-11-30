import { ROUTE } from 'const/routes'
import { parseNextPath } from 'utils/navigation/parseNextPath'

export function readEmailQueryParam(): string {
  if (typeof window === 'undefined') {
    return ''
  }
  return new URLSearchParams(window.location.search).get('email') ?? ''
}

export type SignInReason = 'session-ended'

export function goToSignIn(returnPath?: string, reason?: SignInReason): void {
  const query = new URLSearchParams()
  if (returnPath) {
    query.set('next', returnPath)
  }
  if (reason) {
    query.set('reason', reason)
  }
  const search = query.toString()
  window.location.assign(search ? `${ROUTE.SIGN_IN}?${search}` : ROUTE.SIGN_IN)
}

export function readSignInReason(): SignInReason | null {
  if (typeof window === 'undefined') {
    return null
  }
  return new URLSearchParams(window.location.search).get('reason') === 'session-ended'
    ? 'session-ended'
    : null
}

export function goToForgotPassword(): void {
  window.location.assign(ROUTE.FORGOT_PASSWORD)
}

export function goToPasswordReset(email: string): void {
  window.location.assign(`${ROUTE.RESET_PASSWORD}?email=${encodeURIComponent(email)}`)
}

// The one destination after any sign-in or completed reset: the `next` path when given, else home.
export function goToAfterSignIn(): void {
  window.location.assign(parseNextPath(window.location.search) ?? ROUTE.HOME)
}

// Opens onboarding. `returnPath` is where leaving it goes; sign-up and Settings both use this.
export function goToOnboarding(returnPath?: string): void {
  const query = returnPath ? `?next=${encodeURIComponent(returnPath)}` : ''
  window.location.assign(`${ROUTE.ONBOARDING}${query}`)
}

export function leaveOnboarding(): void {
  window.location.assign(parseNextPath(window.location.search) ?? ROUTE.HOME)
}

// Ignores `?next=`, so a visitor turned away can never be sent back here.
export function goToHome(): void {
  window.location.replace(ROUTE.HOME)
}
