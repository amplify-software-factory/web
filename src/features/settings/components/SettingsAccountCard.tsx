import { Avatar } from 'components/actor/Avatar'
import { Skeleton } from 'components/ui/Skeleton'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { useAccountSummary } from 'hooks/useAccountSummary'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

export function SettingsAccountCard() {
  const { t } = useTranslation()
  const account = useAccountSummary()

  if (account.isPending) {
    return (
      <div
        aria-busy="true"
        className="border-border-strong bg-card flex items-center gap-3 rounded-xl border p-3"
      >
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </div>
    )
  }

  if (account.isError || !account.data) {
    return (
      <div className="border-border-strong bg-card rounded-xl border p-3">
        <SettingsLoadError
          message={t('settings.account.loadError')}
          onRetry={() => account.refetch()}
        />
      </div>
    )
  }

  const { imageUrl, isOwner, name, roleName } = account.data
  const badge = isOwner ? t('settings.members.owner') : roleName

  return (
    <section
      aria-label={t('settings.account.label')}
      className="border-border-strong bg-card flex items-center gap-3 rounded-xl border p-3"
    >
      <Avatar handle={name} imageUrl={imageUrl} placeholder={!imageUrl} size="md" />
      <div className="flex min-w-0 flex-col items-start gap-1.5">
        <p className="text-label truncate font-medium">{name}</p>
        {badge ? (
          <span className="bg-success/10 text-caption-sm text-success rounded-full px-2.5 py-0.5 font-medium">
            {badge}
          </span>
        ) : null}
      </div>
    </section>
  )
}
