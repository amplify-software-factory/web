import { emailSchema, newPasswordSchema } from 'utils/auth/authFieldSchemas'
import { z } from 'zod'

export const signUpSchema = z.object({
  email: emailSchema,
  password: newPasswordSchema,
  terms: z.boolean().refine((agreed) => agreed, { message: 'auth.signUp.termsRequired' }),
})
export type SignUpFormData = z.infer<typeof signUpSchema>
