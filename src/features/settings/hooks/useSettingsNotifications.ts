import { useQuery } from '@tanstack/react-query'
import { getNotificationPreferences } from 'api/user-api'
import { QUERY_KEY } from 'const/query-keys'

const settingsNotificationsQuery = {
  queryFn: getNotificationPreferences,
  queryKey: QUERY_KEY.SETTINGS_NOTIFICATIONS,
}

export function useSettingsNotifications() {
  return useQuery(settingsNotificationsQuery)
}
