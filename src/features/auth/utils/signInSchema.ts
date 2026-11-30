import { emailSchema } from 'utils/auth/authFieldSchemas'
import { z } from 'zod'

// Non-empty only: a password set before a policy change must still be able to sign in.
export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'auth.common.passwordRequired'),
})
export type SignInFormData = z.infer<typeof signInSchema>
