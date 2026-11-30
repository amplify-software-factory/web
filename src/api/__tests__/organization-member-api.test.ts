// @vitest-environment node
import { listOrganizationMembers } from 'api/organization-member-api'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { listMock } = vi.hoisted(() => ({ listMock: vi.fn() }))

vi.mock('aws-amplify/data', () => ({
  generateClient: () => ({ queries: { listOrganizationMembers: listMock } }),
}))

describe('listOrganizationMembers', () => {
  beforeEach(() => {
    listMock.mockReset()
  })

  it('maps a backend member to the app shape and turns missing fields into null', () => {
    listMock.mockResolvedValue({
      data: [
        {
          authority: 'OWNER',
          email: 'owner@example.test',
          fullName: 'Owner Name',
          membershipStatus: 'ACTIVE',
          roleId: 'role-1',
          roleName: 'Admin',
          userId: 'user-1',
        },
        { userId: 'user-2' },
      ],
    })
    return expect(listOrganizationMembers('org-1')).resolves.toEqual([
      {
        authority: 'OWNER',
        email: 'owner@example.test',
        fullName: 'Owner Name',
        imageUrl: null,
        membershipStatus: 'ACTIVE',
        roleId: 'role-1',
        roleName: 'Admin',
        userId: 'user-1',
      },
      {
        authority: null,
        email: null,
        fullName: '',
        imageUrl: null,
        membershipStatus: null,
        roleId: null,
        roleName: null,
        userId: 'user-2',
      },
    ])
  })

  it('drops a row that has no user id', () => {
    listMock.mockResolvedValue({ data: [null, { fullName: 'No Id' }] })
    return expect(listOrganizationMembers('org-1')).resolves.toEqual([])
  })

  it('throws when the backend answers with errors', () => {
    listMock.mockResolvedValue({ data: null, errors: [{ message: 'denied' }] })
    return expect(listOrganizationMembers('org-1')).rejects.toThrow()
  })
})
