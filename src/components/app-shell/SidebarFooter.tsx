import { Avatar } from 'components/actor/Avatar'
import { LogOutIcon } from 'components/icons/LogOutIcon'
import { Skeleton } from 'components/ui/Skeleton'
import { ROUTE } from 'const/routes'
import { useNavOrganization } from 'hooks/useNavOrganization'
import { usePrefetchAccountQueries } from 'hooks/usePrefetchAccountQueries'
import { useSignOut } from 'hooks/useSignOut'
import { Providers } from 'providers/Providers'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

const FOOTER_ROW_CLASS =
  'focus-ring flex w-full items-center gap-3 rounded-lg px-3 py-2 text-body-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground active:bg-sidebar-accent active:text-sidebar-foreground disabled:opacity-60'

function LogOutRow() {
  const { t } = useTranslation()
  const signOut = useSignOut()

  return (
    <button
      className={FOOTER_ROW_CLASS}
      disabled={signOut.isPending}
      onClick={() => signOut.mutate()}
      type="button"
    >
      <LogOutIcon />
      <span>{t('shell.logOut')}</span>
    </button>
  )
}

function SidebarFooterInner() {
  const { t } = useTranslation()
  // The sidebar mounts on every app page and already reads the organization, so it also warms the settings shell.
  usePrefetchAccountQueries()
  const organization = useNavOrganization()
  return (
    <div className="border-sidebar-border flex flex-col gap-1 border-t py-3">
      {/* The organization row opens settings. The name gets the row's full width, up to two lines. */}
      <a
        aria-busy={organization === undefined || undefined}
        href={ROUTE.SETTINGS_PROFILE}
        className={FOOTER_ROW_CLASS}
      >
        <Avatar handle={organization?.name} imageUrl={organization?.imageUrl} size="ml" />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {organization === undefined ? (
            <Skeleton className="my-0.5 h-4 w-full" />
          ) : (
            <span className="text-sidebar-foreground line-clamp-2 leading-snug font-semibold">
              {organization?.name || t('shell.accountFallback')}
            </span>
          )}
        </span>
      </a>
      <LogOutRow />
    </div>
  )
}

// The shell is its own island, so the footer carries its own providers for the organization read and sign-out.
export function SidebarFooter() {
  return (
    <Providers>
      <SidebarFooterInner />
    </Providers>
  )
}
