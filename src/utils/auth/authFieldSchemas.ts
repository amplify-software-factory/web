import { PASSWORD_MIN_LENGTH } from 'const/password'
import { z } from 'zod'

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'auth.common.emailRequired')
  .pipe(z.email('auth.common.emailInvalid'))

export const newPasswordSchema = z.string().min(PASSWORD_MIN_LENGTH, 'auth.common.passwordMin')

export const codeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'auth.common.codeRequired')
