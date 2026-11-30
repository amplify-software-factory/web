import { useMutation } from '@tanstack/react-query'
import { deleteOrganization, requireOrganizationId } from 'api/organization-api'

interface DeleteOrganizationOptions {
  onSuccess: () => void
}

export function useDeleteOrganization({ onSuccess }: DeleteOrganizationOptions) {
  return useMutation({
    mutationFn: async () => {
      await deleteOrganization(await requireOrganizationId())
    },
    onSuccess,
  })
}
