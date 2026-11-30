import { useMutation } from '@tanstack/react-query'
import { requestPasswordReset } from 'api/auth-api'
import type { ForgotPasswordFormData } from 'features/auth/utils/forgotPasswordSchema'

interface RequestPasswordResetOptions {
  onSuccess: (address: string) => void
}

// Resolves for any email, so the screen never reveals whether an account exists.
export function useRequestPasswordReset({ onSuccess }: RequestPasswordResetOptions) {
  return useMutation({
    mutationFn: async ({ email }: ForgotPasswordFormData) => {
      await requestPasswordReset(email)
      return email
    },
    onSuccess,
  })
}
