import { newPasswordSchema } from 'utils/auth/authFieldSchemas'
import { z } from 'zod'

export const setNewPasswordSchema = z.object({
  password: newPasswordSchema,
})
export type SetNewPasswordFormData = z.infer<typeof setNewPasswordSchema>
