// @vitest-environment node
import type { OrganizationMember } from 'api/organization-member-api'
import { excludeRemovedMembers } from 'features/settings/utils/excludeRemovedMembers'
import { describe, expect, it } from 'vitest'

function member(userId: string, membershipStatus: OrganizationMember['membershipStatus']) {
  return {
    authority: null,
    email: null,
    fullName: userId,
    imageUrl: null,
    membershipStatus,
    roleId: null,
    roleName: null,
    userId,
  }
}

describe('excludeRemovedMembers', () => {
  it('drops members whose membership is REMOVED and keeps every other status', () => {
    const members = [
      member('a', 'ACTIVE'),
      member('b', 'REMOVED'),
      member('c', 'INVITED'),
      member('d', null),
    ]

    expect(excludeRemovedMembers(members).map((item) => item.userId)).toEqual(['a', 'c', 'd'])
  })
})
