import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { manageOrganizationMember } from 'api/organization-member-api'
import { updateCachedMembers } from 'features/settings/utils/updateCachedMembers'

// Removes a member from the organization, then drops the member from the cache.
export function useDeleteMember() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (userId: string) => {
      await manageOrganizationMember({
        action: 'REMOVE',
        organizationId: await requireOrganizationId(),
        userId,
      })
    },
    onSuccess: (_data, userId) =>
      updateCachedMembers(queryClient, (cached) =>
        cached.filter((member) => member.userId !== userId),
      ),
  })
}
