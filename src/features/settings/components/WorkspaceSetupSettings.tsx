import { Button } from 'components/ui/Button'
import { Skeleton } from 'components/ui/Skeleton'
import { ROUTE } from 'const/routes'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { useWorkspaceSetup } from 'features/settings/hooks/useWorkspaceSetup'
import { useTranslation } from 'react-i18next'
import { goToOnboarding } from 'services/navigation'
import 'providers/i18n-config'

const WORKSPACE_SETUP_PATH = ROUTE.SETTINGS_WORKSPACE_SETUP

// Status of onboarding (and the product's data coverage), with the way in: Finish setup until it is completed, then Review setup.
export function WorkspaceSetupSettings() {
  const { t } = useTranslation()
  const summary = useWorkspaceSetup()
  if (summary.isPending) {
    return <Skeleton className="rounded-card h-32" />
  }
  if (summary.isError) {
    return (
      <SettingsLoadError
        message={t('settings.workspaceSetup.loadError')}
        onRetry={() => summary.refetch()}
      />
    )
  }
  const mayOpen = summary.data?.authority === 'OWNER' || summary.data?.authority === 'ADMIN'
  if (!(summary.data && mayOpen)) {
    return (
      <p className="text-body-sm text-muted-foreground">
        {t('settings.workspaceSetup.ownersOnly')}
      </p>
    )
  }
  const { status } = summary.data
  const completed = status === 'COMPLETED'
  return (
    <section className="rounded-card border-border bg-card flex flex-col gap-4 border p-5">
      <dl className="flex flex-col gap-1">
        <dt className="text-caption text-muted-foreground">
          {t('settings.workspaceSetup.statusLabel')}
        </dt>
        <dd className="text-label font-medium">
          {t(`settings.workspaceSetup.status.${status ?? 'NOT_STARTED'}`)}
        </dd>
      </dl>
      <div>
        <Button onClick={() => goToOnboarding(WORKSPACE_SETUP_PATH)} variant="secondary">
          {t(completed ? 'settings.workspaceSetup.review' : 'settings.workspaceSetup.finish')}
        </Button>
      </div>
    </section>
  )
}
