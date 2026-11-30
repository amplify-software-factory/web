import { useMutation } from '@tanstack/react-query'
import { confirmPasswordReset, signIn } from 'api/auth-api'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import type { ResetPasswordFormData } from 'features/auth/utils/resetPasswordSchema'

interface ConfirmPasswordResetOptions {
  email: string
  onError: (error: Error) => void
  onSigningIn: () => void
  onSuccess: (signedIn: boolean) => void
}

// Sets the new password, then signs in with it. Resolves false when the sign-in leaves a step open.
export function useConfirmPasswordReset({
  email,
  onError,
  onSigningIn,
  onSuccess,
}: ConfirmPasswordResetOptions) {
  return useMutation({
    mutationFn: async ({ code, password }: ResetPasswordFormData) => {
      await confirmPasswordReset(email, code, password)
      onSigningIn()
      const step = await signIn(email, password)
      if (step !== 'DONE') {
        return false
      }
      await completeSignIn()
      return true
    },
    onError,
    onSuccess,
  })
}
