import { codeSchema } from 'utils/auth/authFieldSchemas'
import { z } from 'zod'

export const emailCodeSchema = z.object({
  code: codeSchema,
})
export type EmailCodeFormData = z.infer<typeof emailCodeSchema>
