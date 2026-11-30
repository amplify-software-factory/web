import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { createOrganizationRole } from 'api/organization-role-api'
import { QUERY_KEY } from 'const/query-keys'
import { ROLE_FEATURE_ORDER } from 'features/settings/utils/roleLabelKeys'

interface CreateRoleOptions {
  onSuccess: (roleId: string) => void
}

// Creates a custom role named "New role" with view access to every feature. `onSuccess` gets the new role's
// id before the role list refetch.
export function useCreateRole({ onSuccess }: CreateRoleOptions) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (): Promise<string> => {
      const newRoleFeatureAccess = ROLE_FEATURE_ORDER.map((feature) => ({
        feature,
        level: 'VIEW' as const,
      }))
      return createOrganizationRole(await requireOrganizationId(), {
        approvalAbilities: [],
        baseLevel: 'STANDARD',
        featureAccess: newRoleFeatureAccess,
        name: 'New role',
      })
    },
    onSuccess: async (roleId) => {
      onSuccess(roleId)
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY.SETTINGS_ROLES })
    },
  })
}
