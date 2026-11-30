import { useMutation } from '@tanstack/react-query'
import { type ConfirmSignUpStep, confirmSignUp } from 'api/auth-api'
import type { EmailCodeFormData } from 'features/auth/utils/emailCodeSchema'

interface ConfirmSignUpOptions {
  email: string
  onError: (error: Error) => void
  onSuccess: (step: ConfirmSignUpStep) => void | Promise<void>
}

export function useConfirmSignUp({ email, onError, onSuccess }: ConfirmSignUpOptions) {
  return useMutation({
    mutationFn: async ({ code }: EmailCodeFormData) => await confirmSignUp(email, code),
    onError,
    onSuccess,
  })
}
