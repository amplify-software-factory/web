// @vitest-environment node
import { emailCodeSchema } from 'features/auth/utils/emailCodeSchema'
import { describe, expect, it } from 'vitest'

describe('emailCodeSchema', () => {
  it('accepts exactly six digits and rejects anything else', () => {
    expect(emailCodeSchema.safeParse({ code: '123456' }).success).toBe(true)
    expect(emailCodeSchema.safeParse({ code: '12345' }).success).toBe(false)
    expect(emailCodeSchema.safeParse({ code: 'abcdef' }).success).toBe(false)
  })
})
