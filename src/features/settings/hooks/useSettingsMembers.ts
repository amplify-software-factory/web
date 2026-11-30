import { useQuery } from '@tanstack/react-query'
import { requireOrganizationId } from 'api/organization-api'
import { listOrganizationMembers } from 'api/organization-member-api'
import { QUERY_KEY } from 'const/query-keys'
import { excludeRemovedMembers } from 'features/settings/utils/excludeRemovedMembers'

export function useSettingsMembers() {
  return useQuery({
    queryFn: async () =>
      excludeRemovedMembers(await listOrganizationMembers(await requireOrganizationId())),
    queryKey: QUERY_KEY.SETTINGS_MEMBERS,
  })
}
