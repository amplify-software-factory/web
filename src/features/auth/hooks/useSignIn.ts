import { useMutation } from '@tanstack/react-query'
import { completeNewPassword, resendSignUpCode, type SignInStep, signIn } from 'api/auth-api'
import { authErrorCodeOf } from 'api/auth-error'
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import type { SignInFormData } from 'features/auth/utils/signInSchema'
import { useState } from 'react'
import { goToAfterSignIn } from 'services/navigation'

type AwaitingStep = Exclude<SignInStep, 'DONE'>

interface AwaitingSignIn {
  email: string
  step: AwaitingStep
}

// The sign-in attempt for the sign-in page, then the step a correct password can leave open. A new account waits
// for its code; an invited member sets a password first. Repeated wrong passwords are throttled by Cognito
// (TOO_MANY_ATTEMPTS), not here.
export function useSignIn() {
  const [awaiting, setAwaiting] = useState<AwaitingSignIn | null>(null)
  const signInMutation = useMutation({
    mutationFn: async ({ email, password }: SignInFormData) => {
      const step = await signIn(email, password)
      if (step === 'CONFIRM_SIGN_UP') {
        await resendSignUpCode(email)
      }
      if (step === 'DONE') {
        await completeSignIn()
      }
      return { email, step }
    },
    onSuccess: ({ email, step }) => {
      if (step === 'DONE') {
        goToAfterSignIn()
        return
      }
      setAwaiting({ email, step })
    },
  })

  const newPasswordMutation = useMutation({
    mutationFn: async (newPassword: string) => {
      await completeNewPassword(newPassword)
      await completeSignIn()
    },
    onSuccess: () => goToAfterSignIn(),
  })

  const failure =
    awaiting?.step === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'
      ? newPasswordMutation.error
      : signInMutation.error

  return {
    awaiting,
    errorKey: failure ? AUTH_ERROR_KEYS[authErrorCodeOf(failure)] : null,
    pending: signInMutation.isPending || newPasswordMutation.isPending,
    submit: (data: SignInFormData) => signInMutation.mutate(data),
    submitNewPassword: (newPassword: string) => newPasswordMutation.mutate(newPassword),
  }
}
