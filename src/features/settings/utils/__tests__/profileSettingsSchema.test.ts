// @vitest-environment node
import { profileSettingsSchema } from 'features/settings/utils/profileSettingsSchema'
import { describe, expect, it } from 'vitest'

const valid = {
  email: 'owner@example.test',
  fullName: 'Owner Name',
  jobTitle: '',
  language: 'en',
  phone: '',
  theme: 'dark',
} as const

function messageFor(input: Record<string, unknown>): string | undefined {
  return profileSettingsSchema.safeParse({ ...valid, ...input }).error?.issues[0]?.message
}

describe('profileSettingsSchema', () => {
  it('accepts a complete profile with an empty phone', () => {
    expect(profileSettingsSchema.safeParse(valid).success).toBe(true)
  })

  it('requires a full name', () => {
    expect(messageFor({ fullName: '   ' })).toBe('settings.profile.fullNameRequired')
  })

  it('accepts a phone number in E.164 form, ignoring spaces', () => {
    expect(messageFor({ phone: '+86 138 0013 8000' })).toBeUndefined()
  })

  it('rejects a phone number that is not in E.164 form', () => {
    expect(messageFor({ phone: '13800138000' })).toBe('settings.profile.phoneInvalid')
  })

  it('accepts only a supported language and theme', () => {
    expect(messageFor({ language: 'fr' })).toBeDefined()
    expect(messageFor({ theme: 'blue' })).toBeDefined()
  })
})
