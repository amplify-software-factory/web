import { DropdownSelect } from 'components/ui/DropdownSelect'
import { Skeleton } from 'components/ui/Skeleton'
import { Switch } from 'components/ui/Switch'
import { QUERY_KEY } from 'const/query-keys'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { SettingsSaveBar } from 'features/settings/components/SettingsSaveBar'
import { useSettingsNotifications } from 'features/settings/hooks/useSettingsNotifications'
import { useSettingsSave } from 'features/settings/hooks/useSettingsSave'
import { useUpdateProfile } from 'features/settings/hooks/useUpdateProfile'
import {
  DELIVERY_CHANNELS,
  type NotificationSettingsValues,
  notificationSettingsFromBackend,
} from 'features/settings/utils/notificationSettingsValues'
import { useOrganizationAuthority } from 'hooks/useOrganizationAuthority'
import 'providers/i18n-config'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { NotificationDeliveryChannel } from 'schema-types/enum-values'

type ToggleKey =
  | 'agentRunsEnabled'
  | 'approvalsWaitingEnabled'
  | 'newInquiriesEnabled'
  | 'tasksAssignedEnabled'
  | 'weeklyDigestEnabled'

interface ToggleRow {
  adminOnly?: boolean
  hintKey: string
  key: ToggleKey
  labelKey: string
}

const TOGGLE_ROWS: ToggleRow[] = [
  {
    adminOnly: true,
    hintKey: 'settings.notifications.approvalsWaitingHint',
    key: 'approvalsWaitingEnabled',
    labelKey: 'settings.notifications.approvalsWaiting',
  },
  {
    hintKey: 'settings.notifications.tasksAssignedHint',
    key: 'tasksAssignedEnabled',
    labelKey: 'settings.notifications.tasksAssigned',
  },
  {
    hintKey: 'settings.notifications.agentRunsHint',
    key: 'agentRunsEnabled',
    labelKey: 'settings.notifications.agentRuns',
  },
  {
    hintKey: 'settings.notifications.inquiriesHint',
    key: 'newInquiriesEnabled',
    labelKey: 'settings.notifications.inquiries',
  },
  {
    hintKey: 'settings.notifications.weeklyDigestHint',
    key: 'weeklyDigestEnabled',
    labelKey: 'settings.notifications.weeklyDigest',
  },
]

const CHANNEL_LABEL_KEY: Record<NotificationDeliveryChannel, string> = {
  EMAIL_AND_IN_APP: 'settings.notifications.channelEmailAndInApp',
  EMAIL_ONLY: 'settings.notifications.channelEmailOnly',
  IN_APP_ONLY: 'settings.notifications.channelInAppOnly',
}

export function NotificationSettings() {
  const { t } = useTranslation()
  const notifications = useSettingsNotifications()

  if (notifications.isPending) {
    return <NotificationSettingsSkeleton />
  }

  if (notifications.isError) {
    return (
      <SettingsLoadError
        message={t('settings.notifications.loadError')}
        onRetry={() => notifications.refetch()}
      />
    )
  }

  return <NotificationSettingsForm settings={notificationSettingsFromBackend(notifications.data)} />
}

interface NotificationSettingsFormProps {
  settings: NotificationSettingsValues
}

function NotificationSettingsForm({ settings }: NotificationSettingsFormProps) {
  const { t } = useTranslation()
  const authority = useOrganizationAuthority()
  const form = useForm<NotificationSettingsValues>({ defaultValues: settings })
  const { control, formState, handleSubmit, reset } = form
  const updateProfile = useUpdateProfile()
  const save = useSettingsSave(
    form,
    (preferences) => updateProfile.mutateAsync({ notificationPreferences: preferences }),
    QUERY_KEY.SETTINGS_NOTIFICATIONS,
  )

  const canApprove = authority.data === 'ADMIN' || authority.data === 'OWNER'
  const rows = TOGGLE_ROWS.filter((row) => !row.adminOnly || canApprove)

  return (
    <form
      className="flex flex-col gap-5"
      noValidate
      onSubmit={handleSubmit((values) => save.mutate(values))}
    >
      {save.isError ? <SettingsAlert>{t('settings.notifications.saveError')}</SettingsAlert> : null}

      <ul className="flex flex-col">
        {rows.map((row) => {
          const labelId = `notification-${row.key}-label`
          return (
            <li
              className="border-border flex items-center justify-between gap-4 border-b py-4 first:pt-0 last:border-0 last:pb-0"
              key={row.key}
            >
              <div className="min-w-0">
                <p className="text-body font-medium" id={labelId}>
                  {t(row.labelKey)}
                </p>
                <p className="text-caption text-muted-foreground">{t(row.hintKey)}</p>
              </div>
              <Controller
                control={control}
                name={row.key}
                render={({ field }) => (
                  <Switch
                    aria-labelledby={labelId}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </li>
          )
        })}
      </ul>

      <div className="border-border flex items-center justify-between gap-4 border-t pt-5">
        <span className="text-body font-medium">{t('settings.notifications.channel')}</span>
        <Controller
          control={control}
          name="deliveryChannel"
          render={({ field }) => (
            <DropdownSelect
              ariaLabel={t('settings.notifications.channel')}
              onChange={field.onChange}
              options={DELIVERY_CHANNELS.map((channel) => ({
                label: t(CHANNEL_LABEL_KEY[channel]),
                value: channel,
              }))}
              value={field.value}
            />
          )}
        />
      </div>

      {formState.isDirty ? (
        <SettingsSaveBar onDiscard={() => reset()} saving={save.isPending} />
      ) : null}
    </form>
  )
}

const NOTIFICATION_SKELETON_ROWS = ['approvals', 'tasks', 'agents', 'inquiries', 'digest']

function NotificationSettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-5">
      {NOTIFICATION_SKELETON_ROWS.map((row) => (
        <div className="flex items-center justify-between gap-4" key={row}>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-72" />
          </div>
          <Skeleton className="h-6 w-11 rounded-full" />
        </div>
      ))}
    </div>
  )
}
