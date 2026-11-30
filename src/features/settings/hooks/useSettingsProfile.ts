import { useQuery } from '@tanstack/react-query'
import { getUserProfile } from 'api/user-api'
import { QUERY_KEY } from 'const/query-keys'

const settingsProfileQuery = {
  queryFn: getUserProfile,
  queryKey: QUERY_KEY.SETTINGS_PROFILE,
}

export function useSettingsProfile() {
  return useQuery(settingsProfileQuery)
}
