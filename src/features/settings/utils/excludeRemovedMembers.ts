import type { OrganizationMember } from 'api/organization-member-api'

// The backend still lists removed members to admins; they have left, so settings does not show them.
export function excludeRemovedMembers(members: OrganizationMember[]): OrganizationMember[] {
  return members.filter((member) => member.membershipStatus !== 'REMOVED')
}
