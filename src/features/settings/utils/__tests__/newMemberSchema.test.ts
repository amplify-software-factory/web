// @vitest-environment node
import { newMemberSchema } from 'features/settings/utils/newMemberSchema'
import { describe, expect, it } from 'vitest'

const valid = { email: 'invitee@example.test', fullName: 'Invitee', roleId: 'role-1' }

describe('newMemberSchema', () => {
  it('accepts an email, a name and a role', () => {
    expect(newMemberSchema.safeParse(valid).success).toBe(true)
  })

  it('rejects an email that is not an address', () => {
    const result = newMemberSchema.safeParse({ ...valid, email: 'invitee at example' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe('settings.members.errors.emailInvalid')
  })

  it('requires a name of at most 50 characters', () => {
    expect(newMemberSchema.safeParse({ ...valid, fullName: '   ' }).success).toBe(false)
    expect(newMemberSchema.safeParse({ ...valid, fullName: 'a'.repeat(51) }).success).toBe(false)
  })

  it('requires a role', () => {
    const result = newMemberSchema.safeParse({ ...valid, roleId: '' })
    expect(result.error?.issues[0]?.message).toBe('settings.members.errors.roleRequired')
  })
})
