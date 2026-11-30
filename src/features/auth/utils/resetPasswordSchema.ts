import { codeSchema, newPasswordSchema } from 'utils/auth/authFieldSchemas'
import { z } from 'zod'

export const resetPasswordSchema = z.object({
  code: codeSchema,
  password: newPasswordSchema,
})
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
