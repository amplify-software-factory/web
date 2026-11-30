import { useMutation } from '@tanstack/react-query'
import { resolveExistingAccount, signUp } from 'api/auth-api'
import { authErrorCodeOf } from 'api/auth-error'
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import type { SignUpFormData } from 'features/auth/utils/signUpSchema'
import { useState } from 'react'
import { goToAfterSignIn } from 'services/navigation'

// Creates the account. An email that already has one is resolved rather than failing: the right password
// signs in, an unconfirmed account goes to the code step, and any other password is reported as a duplicate.
export function useSignUp() {
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: async ({ email, password }: SignUpFormData) => {
      try {
        await signUp(email, password)
        return { email, outcome: 'NEEDS_CONFIRMATION' as const }
      } catch (error) {
        if (authErrorCodeOf(error) !== 'DUPLICATE_EMAIL') {
          throw error
        }
        const outcome = await resolveExistingAccount(email, password)
        if (outcome === 'SIGN_IN_FAILED') {
          throw error
        }
        return { email, outcome }
      }
    },
    onSuccess: async ({ email, outcome }) => {
      if (outcome === 'SIGNED_IN') {
        await completeSignIn()
        goToAfterSignIn()
        return
      }
      setPendingEmail(email)
    },
  })

  return {
    errorKey: mutation.error ? AUTH_ERROR_KEYS[authErrorCodeOf(mutation.error)] : null,
    pending: mutation.isPending,
    pendingEmail,
    // Back from the code step to the form, e.g. to fix a mistyped email.
    restart: () => setPendingEmail(null),
    submit: (data: SignUpFormData) => mutation.mutate(data),
  }
}
