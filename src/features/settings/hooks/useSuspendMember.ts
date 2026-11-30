import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { manageOrganizationMember, type OrganizationMember } from 'api/organization-member-api'
import { updateCachedMembers } from 'features/settings/utils/updateCachedMembers'

// Suspends or reinstates a member, then marks the member in the cache.
export function useSuspendMember() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ suspended, userId }: { suspended: boolean; userId: string }) => {
      await manageOrganizationMember({
        action: suspended ? 'SUSPEND' : 'UNSUSPEND',
        organizationId: await requireOrganizationId(),
        userId,
      })
    },
    onSuccess: (_data, { suspended, userId }) =>
      updateCachedMembers(queryClient, (cached) =>
        cached.map(
          (member): OrganizationMember =>
            member.userId === userId
              ? { ...member, membershipStatus: suspended ? 'SUSPENDED' : 'ACTIVE' }
              : member,
        ),
      ),
  })
}
