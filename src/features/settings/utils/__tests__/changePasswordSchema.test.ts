// @vitest-environment node
import { changePasswordSchema } from 'features/settings/utils/changePasswordSchema'
import { describe, expect, it } from 'vitest'

describe('changePasswordSchema', () => {
  it('requires a current password and an 8+ character new password', () => {
    expect(
      changePasswordSchema.safeParse({ currentPassword: 'whatever', newPassword: 'password1' })
        .success,
    ).toBe(true)
    expect(
      changePasswordSchema.safeParse({ currentPassword: '', newPassword: 'password1' }).success,
    ).toBe(false)
    expect(
      changePasswordSchema.safeParse({ currentPassword: 'whatever', newPassword: 'short' }).success,
    ).toBe(false)
  })
})
