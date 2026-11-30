import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteOrganizationRole } from 'api/organization-role-api'
import { QUERY_KEY } from 'const/query-keys'

export function useDeleteRole() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (roleId: string) => deleteOrganizationRole(roleId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY.SETTINGS_ROLES })
    },
  })
}
