// @vitest-environment node
import { forgotPasswordSchema } from 'features/auth/utils/forgotPasswordSchema'
import { describe, expect, it } from 'vitest'

describe('forgotPasswordSchema', () => {
  it('rejects an empty email', () => {
    expect(forgotPasswordSchema.safeParse({ email: '' }).success).toBe(false)
  })
})
