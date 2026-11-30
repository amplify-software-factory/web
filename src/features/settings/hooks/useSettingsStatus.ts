import { useQuery } from '@tanstack/react-query'
import { getOrganizationStatus } from 'api/organization-api'
import { QUERY_KEY } from 'const/query-keys'

export function useSettingsStatus() {
  return useQuery({
    queryFn: getOrganizationStatus,
    queryKey: QUERY_KEY.SETTINGS_STATUS,
  })
}
