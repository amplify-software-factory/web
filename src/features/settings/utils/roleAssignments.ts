import type { OrganizationMember } from 'api/organization-member-api'

export interface RoleAssignmentFormValues {
  roles: Record<string, string>
}

export function toRoleAssignments(members: OrganizationMember[]): RoleAssignmentFormValues {
  return {
    roles: Object.fromEntries(members.map((member) => [member.userId, member.roleId ?? ''])),
  }
}
