import { newPasswordSchema } from 'utils/auth/authFieldSchemas'
import { z } from 'zod'
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'auth.changePassword.currentRequired'),
    newPassword: newPasswordSchema,
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: 'auth.changePassword.samePassword',
    path: ['newPassword'],
  })
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>
