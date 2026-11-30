import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { inviteOrganizationMember } from 'api/organization-member-api'
import { QUERY_KEY } from 'const/query-keys'
import type { NewMemberFormData } from 'features/settings/utils/newMemberSchema'

interface InviteMemberOptions {
  onSuccess: () => void
}

// `onSuccess` runs before the member list refetch, so the form clears while the list reloads.
export function useInviteMember({ onSuccess }: InviteMemberOptions) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: NewMemberFormData) =>
      inviteOrganizationMember({ ...input, organizationId: await requireOrganizationId() }),
    onSuccess: async () => {
      onSuccess()
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY.SETTINGS_MEMBERS })
    },
  })
}
