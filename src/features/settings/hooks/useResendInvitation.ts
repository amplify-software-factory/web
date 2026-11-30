import { useMutation } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { manageOrganizationMember } from 'api/organization-member-api'

export function useResendInvitation() {
  return useMutation({
    mutationFn: async (userId: string) => {
      await manageOrganizationMember({
        action: 'RESEND_INVITATION',
        organizationId: await requireOrganizationId(),
        userId,
      })
    },
  })
}
