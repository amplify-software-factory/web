import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  deactivateOrganization,
  reactivateOrganization,
  requireOrganizationId,
} from 'api/organization-api'
import { QUERY_KEY } from 'const/query-keys'

interface UpdateOrganizationStatusOptions {
  onSuccess: () => void
}

// Reactivates the organization when `active` is true, otherwise deactivates it. `onSuccess` runs before the
// status refetch.
export function useUpdateOrganizationStatus({ onSuccess }: UpdateOrganizationStatusOptions) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (active: boolean) => {
      const organizationId = await requireOrganizationId()
      if (active) {
        await reactivateOrganization(organizationId)
        return
      }
      await deactivateOrganization(organizationId)
    },
    onSuccess: async () => {
      onSuccess()
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY.SETTINGS_STATUS })
    },
  })
}
