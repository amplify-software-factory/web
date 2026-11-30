import { useQuery } from '@tanstack/react-query'
import { QUERY_KEY } from 'const/query-keys'
import { getSettingsSecurity } from 'features/settings/utils/securitySettingsData'

export function useSettingsSecurity() {
  return useQuery({
    queryFn: getSettingsSecurity,
    queryKey: QUERY_KEY.SETTINGS_SECURITY,
  })
}
