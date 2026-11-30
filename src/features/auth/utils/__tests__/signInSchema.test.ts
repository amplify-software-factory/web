// @vitest-environment node
import { signInSchema } from 'features/auth/utils/signInSchema'
import { describe, expect, it } from 'vitest'

describe('signInSchema', () => {
  it('accepts any non-empty password, so a password set before a policy change still signs in', () => {
    expect(signInSchema.safeParse({ email: 'a@b.com', password: 'short' }).success).toBe(true)
  })

  it('rejects an empty password and an invalid email', () => {
    expect(signInSchema.safeParse({ email: 'a@b.com', password: '' }).success).toBe(false)
    expect(signInSchema.safeParse({ email: 'nope', password: 'password1' }).success).toBe(false)
  })
})
