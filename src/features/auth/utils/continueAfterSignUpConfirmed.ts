import { type ConfirmSignUpStep, signIn } from 'api/auth-api'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { goToOnboarding, goToSignIn } from 'services/navigation'

interface TypedCredentials {
  email: string
  password: string
}

// A confirmed account is a new one, so it lands on onboarding; a returning sign-in lands on the dashboard.
// Amplify's auto sign-in only lives 3 minutes after sign-up (resending a code easily outlasts it), so when it
// has lapsed the password the person typed on this page signs them in; only then is /signin the fallback.
export async function continueAfterSignUpConfirmed(
  step: ConfirmSignUpStep,
  typed?: TypedCredentials,
): Promise<void> {
  if (step === 'DONE' || (typed && (await signInWithTyped(typed)))) {
    await completeSignIn()
    goToOnboarding()
    return
  }
  goToSignIn()
}

async function signInWithTyped({ email, password }: TypedCredentials): Promise<boolean> {
  try {
    return (await signIn(email, password)) === 'DONE'
  } catch {
    return false
  }
}
