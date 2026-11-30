import { IconTile } from 'components/ui/IconTile'
import { Skeleton } from 'components/ui/Skeleton'
import { SettingsAccountCard } from 'features/settings/components/SettingsAccountCard'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { SettingsNav } from 'features/settings/components/SettingsNav'
import {
  canOpenSettingsPage,
  findSettingsPage,
  type SettingsPage,
} from 'features/settings/utils/settingsPages'
import { useOrganizationAuthority } from 'hooks/useOrganizationAuthority'
import { Providers } from 'providers/Providers'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

interface SettingsShellProps {
  href: string
}

type SettingsAuthorityQuery = ReturnType<typeof useOrganizationAuthority>

interface SettingsPageContentProps {
  authority: SettingsAuthorityQuery
  page: SettingsPage
}

// A restricted page waits for the caller's authority, so a member never fires its admin-only reads.
function SettingsPageContent({ authority, page }: SettingsPageContentProps) {
  const { t } = useTranslation()
  const PageContent = page.content
  if (!PageContent) {
    return null
  }
  if (!page.minimumAuthority) {
    return <PageContent />
  }
  if (authority.isPending) {
    return <Skeleton className="h-40 w-full rounded-xl" />
  }
  if (authority.isError) {
    return (
      <SettingsLoadError
        message={t('settings.accessLoadError')}
        onRetry={() => authority.refetch()}
      />
    )
  }
  if (!canOpenSettingsPage(page, authority.data)) {
    return (
      <p className="text-body-sm text-muted-foreground">
        {t(page.minimumAuthority === 'OWNER' ? 'settings.ownerOnly' : 'settings.adminOnly')}
      </p>
    )
  }
  return <PageContent />
}

function SettingsShellContent({ href }: SettingsShellProps) {
  const { t } = useTranslation()
  const authority = useOrganizationAuthority()
  const page = findSettingsPage(href)
  const PageIcon = page?.icon
  const memberView = authority.data === 'MEMBER'
  const descriptionKey =
    memberView && page?.memberDescriptionKey ? page.memberDescriptionKey : page?.descriptionKey

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-title">{t('settings.title')}</h1>
        <p className="text-body-sm text-muted-foreground">
          {t(authority.data === 'MEMBER' ? 'settings.subtitleMember' : 'settings.subtitle')}
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-5">
          <SettingsAccountCard />
          <SettingsNav
            activeHref={page?.navHref ?? href}
            authority={authority.isError ? null : authority.data}
          />
        </div>
        <section className="border-border bg-card text-card-foreground flex flex-col gap-5 self-start rounded-xl border p-6">
          {page && PageIcon ? (
            <header className="flex items-center gap-3">
              <IconTile>
                <PageIcon className="size-4" />
              </IconTile>
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-heading">
                  {t(
                    memberView && page.memberDescriptionKey
                      ? page.labelKey
                      : (page.titleKey ?? page.labelKey),
                  )}
                </h2>
                {descriptionKey ? (
                  <p className="text-body-sm text-muted-foreground mt-0.5">{t(descriptionKey)}</p>
                ) : null}
              </div>
            </header>
          ) : null}
          {page ? <SettingsPageContent authority={authority} page={page} /> : null}
        </section>
      </div>
    </div>
  )
}

export function SettingsShell({ href }: SettingsShellProps) {
  return (
    <Providers>
      <SettingsShellContent href={href} />
    </Providers>
  )
}
