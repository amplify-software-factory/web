import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { manageOrganizationMember, type OrganizationMember } from 'api/organization-member-api'
import type { OrganizationRole } from 'api/organization-role-api'
import type { RoleAssignmentFormValues } from 'features/settings/utils/roleAssignments'
import { updateCachedMembers } from 'features/settings/utils/updateCachedMembers'

async function changeMemberRole(userId: string, roleId: string): Promise<void> {
  await manageOrganizationMember({
    action: 'CHANGE_ROLE',
    organizationId: await requireOrganizationId(),
    roleId,
    userId,
  })
}

// Saves every role that changed in the list, then writes the saved roles into the cache.
export function useUpdateMemberRole(members: OrganizationMember[], roles: OrganizationRole[]) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (values: RoleAssignmentFormValues) => {
      const changed = members.filter(
        (member) => values.roles[member.userId] && values.roles[member.userId] !== member.roleId,
      )
      await Promise.all(
        changed.map((member) => changeMemberRole(member.userId, values.roles[member.userId])),
      )
    },
    onSuccess: (_data, saved) =>
      updateCachedMembers(queryClient, (cached) =>
        cached.map((member) => {
          const roleId = saved.roles[member.userId] || member.roleId
          const roleName = roles.find((role) => role.id === roleId)?.name ?? member.roleName
          return { ...member, roleId, roleName }
        }),
      ),
  })
}
