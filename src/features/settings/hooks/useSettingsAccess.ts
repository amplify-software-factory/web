import { useQuery } from '@tanstack/react-query'
import { getCallerRoleAccess } from 'api/organization-api'
import { QUERY_KEY } from 'const/query-keys'
import { settingsAccessFromBackend } from 'features/settings/utils/accessSettingsMappers'

export function useSettingsAccess() {
  return useQuery({
    queryFn: async () => settingsAccessFromBackend(await getCallerRoleAccess()),
    queryKey: QUERY_KEY.SETTINGS_ACCESS,
  })
}
