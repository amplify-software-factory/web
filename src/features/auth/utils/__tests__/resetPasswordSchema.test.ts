// @vitest-environment node
import { resetPasswordSchema } from 'features/auth/utils/resetPasswordSchema'
import { describe, expect, it } from 'vitest'

describe('resetPasswordSchema', () => {
  it('accepts a six-digit code and an 8+ character password', () => {
    expect(resetPasswordSchema.safeParse({ code: '123456', password: 'password1' }).success).toBe(
      true,
    )
    expect(resetPasswordSchema.safeParse({ code: '123456', password: 'short' }).success).toBe(false)
  })
})
