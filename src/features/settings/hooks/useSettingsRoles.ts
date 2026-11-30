import { useQuery } from '@tanstack/react-query'
import { getOrganizationId } from 'api/organization-api'
import { listOrganizationRoles } from 'api/organization-role-api'
import { QUERY_KEY } from 'const/query-keys'

export function useSettingsRoles() {
  return useQuery({
    queryFn: async () => {
      const organizationId = await getOrganizationId()
      return organizationId ? listOrganizationRoles(organizationId) : []
    },
    queryKey: QUERY_KEY.SETTINGS_ROLES,
  })
}
