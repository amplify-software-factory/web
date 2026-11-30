// @vitest-environment node
import { signUpSchema } from 'features/auth/utils/signUpSchema'
import { describe, expect, it } from 'vitest'

describe('signUpSchema', () => {
  it('accepts an email, an 8+ character password and agreed terms', () => {
    expect(
      signUpSchema.safeParse({ email: 'a@b.com', password: 'password1', terms: true }).success,
    ).toBe(true)
  })

  it('trims the email before validating it', () => {
    const parsed = signUpSchema.safeParse({
      email: '  a@b.com ',
      password: 'password1',
      terms: true,
    })
    expect(parsed.success ? parsed.data.email : undefined).toBe('a@b.com')
  })

  it('rejects a short password and unagreed terms', () => {
    expect(
      signUpSchema.safeParse({ email: 'a@b.com', password: 'short', terms: true }).success,
    ).toBe(false)
    expect(
      signUpSchema.safeParse({ email: 'a@b.com', password: 'password1', terms: false }).success,
    ).toBe(false)
  })
})
