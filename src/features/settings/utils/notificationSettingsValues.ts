import type { NotificationPreferencesValue } from 'api/user-api'
import {
  NOTIFICATION_DELIVERY_CHANNELS,
  type NotificationDeliveryChannel,
} from 'schema-types/enum-values'

export type NotificationSettingsValues = {
  agentRunsEnabled: boolean
  approvalsWaitingEnabled: boolean
  deliveryChannel: NotificationDeliveryChannel
  newInquiriesEnabled: boolean
  tasksAssignedEnabled: boolean
  weeklyDigestEnabled: boolean
}

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettingsValues = {
  agentRunsEnabled: true,
  approvalsWaitingEnabled: true,
  deliveryChannel: 'EMAIL_AND_IN_APP',
  newInquiriesEnabled: true,
  tasksAssignedEnabled: true,
  weeklyDigestEnabled: true,
}

export const DELIVERY_CHANNELS = NOTIFICATION_DELIVERY_CHANNELS

export function notificationSettingsFromBackend(
  value: NotificationPreferencesValue | null | undefined,
): NotificationSettingsValues {
  return {
    agentRunsEnabled: value?.agentRunsEnabled ?? DEFAULT_NOTIFICATION_SETTINGS.agentRunsEnabled,
    approvalsWaitingEnabled:
      value?.approvalsWaitingEnabled ?? DEFAULT_NOTIFICATION_SETTINGS.approvalsWaitingEnabled,
    deliveryChannel: value?.deliveryChannel ?? DEFAULT_NOTIFICATION_SETTINGS.deliveryChannel,
    newInquiriesEnabled:
      value?.newInquiriesEnabled ?? DEFAULT_NOTIFICATION_SETTINGS.newInquiriesEnabled,
    tasksAssignedEnabled:
      value?.tasksAssignedEnabled ?? DEFAULT_NOTIFICATION_SETTINGS.tasksAssignedEnabled,
    weeklyDigestEnabled:
      value?.weeklyDigestEnabled ?? DEFAULT_NOTIFICATION_SETTINGS.weeklyDigestEnabled,
  }
}
