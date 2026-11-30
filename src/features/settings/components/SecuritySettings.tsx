import { Button } from 'components/ui/Button'
import { Skeleton } from 'components/ui/Skeleton'
import { Switch } from 'components/ui/Switch'
import { QUERY_KEY } from 'const/query-keys'
import { ROUTE } from 'const/routes'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { SettingsSaveBar } from 'features/settings/components/SettingsSaveBar'
import { useSettingsSave } from 'features/settings/hooks/useSettingsSave'
import { useSettingsSecurity } from 'features/settings/hooks/useSettingsSecurity'
import { updateSettingsTwoFactor } from 'features/settings/utils/securitySettingsData'
import { useSignOut } from 'hooks/useSignOut'
import 'providers/i18n-config'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

interface SecurityFormValues {
  twoFactorEnabled: boolean
}

export function SecuritySettings() {
  const { t } = useTranslation()
  const security = useSettingsSecurity()

  if (security.isPending) {
    return <SecuritySettingsSkeleton />
  }

  if (security.isError || !security.data) {
    return (
      <SettingsLoadError
        message={t('settings.security.loadError')}
        onRetry={() => security.refetch()}
      />
    )
  }

  return (
    <SecuritySettingsForm
      passwordChangedDaysAgo={security.data.passwordChangedDaysAgo}
      sessionLocations={security.data.sessionLocations}
      twoFactorEnabled={security.data.twoFactorEnabled}
    />
  )
}

interface SecuritySettingsFormProps {
  passwordChangedDaysAgo: number | null
  sessionLocations: string[]
  twoFactorEnabled: boolean
}

function SecuritySettingsForm({
  passwordChangedDaysAgo,
  sessionLocations,
  twoFactorEnabled,
}: SecuritySettingsFormProps) {
  const { t } = useTranslation()
  const form = useForm<SecurityFormValues>({ defaultValues: { twoFactorEnabled } })
  const { control, formState, handleSubmit, reset } = form
  const save = useSettingsSave(
    form,
    (values) => updateSettingsTwoFactor(values.twoFactorEnabled),
    QUERY_KEY.SETTINGS_SECURITY,
  )
  const signOut = useSignOut({ everywhere: true })

  return (
    <form
      className="flex flex-col gap-5"
      noValidate
      onSubmit={handleSubmit((values) => save.mutate(values))}
    >
      {save.isError ? <SettingsAlert>{t('settings.security.saveError')}</SettingsAlert> : null}

      <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <p className="text-body font-medium" id="security-two-factor-label">
            {t('settings.security.twoFactor')}
          </p>
          <p className="text-caption text-muted-foreground">
            {t('settings.security.twoFactorHint')}
          </p>
        </div>
        <Controller
          control={control}
          name="twoFactorEnabled"
          render={({ field }) => (
            <Switch
              aria-labelledby="security-two-factor-label"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="border-border-strong flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4">
        <div className="min-w-0">
          <p className="text-body font-medium">{t('settings.security.password')}</p>
          {passwordChangedDaysAgo !== null ? (
            <p className="text-caption text-muted-foreground">
              {t('settings.security.lastChanged', { days: passwordChangedDaysAgo })}
            </p>
          ) : null}
        </div>
        <Button asChild size="sm" variant="outline">
          <a href={ROUTE.SETTINGS_PASSWORD}>{t('settings.security.changePassword')}</a>
        </Button>
      </div>

      <div className="border-border-strong flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4">
        <div className="min-w-0">
          <p className="text-body font-medium">{t('settings.security.activeSessions')}</p>
          {sessionLocations.length > 0 ? (
            <p className="text-caption text-muted-foreground">
              {t('settings.security.sessions', {
                devices: sessionLocations.length,
                locations: sessionLocations.join(', '),
              })}
            </p>
          ) : null}
        </div>
        <Button
          // Not idle, not pending: the spinner stays through the redirect to sign-in.
          loading={!signOut.isIdle}
          onClick={() => signOut.mutate()}
          size="sm"
          type="button"
          variant="outline"
        >
          {t('settings.security.signOut')}
        </Button>
      </div>

      {formState.isDirty ? (
        <SettingsSaveBar onDiscard={() => reset()} saving={save.isPending} />
      ) : null}
    </form>
  )
}

const SECURITY_SKELETON_ROWS = ['two-factor', 'password', 'sessions']

function SecuritySettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-4">
      {SECURITY_SKELETON_ROWS.map((row) => (
        <div className="flex items-center justify-between gap-4" key={row}>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-64" />
          </div>
          <Skeleton className="h-6 w-11 rounded-full" />
        </div>
      ))}
    </div>
  )
}
