import { useMutation } from '@tanstack/react-query'
import { updatePassword } from 'api/auth-api'
import type { ChangePasswordFormData } from 'features/settings/utils/changePasswordSchema'

export function useChangePassword() {
  return useMutation({
    mutationFn: ({ currentPassword, newPassword }: ChangePasswordFormData) =>
      updatePassword(currentPassword, newPassword),
  })
}
