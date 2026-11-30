import { Avatar } from 'components/actor/Avatar'
import { Skeleton } from 'components/ui/Skeleton'
import { ROUTE } from 'const/routes'
import { useNavIdentity } from 'hooks/useNavIdentity'
import { Providers } from 'providers/Providers'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

function HeaderProfileLinkInner() {
  const { t } = useTranslation()
  const identity = useNavIdentity()
  // The email stands in for a missing name (`handle`); "Account" when neither is known, as in the sidebar.
  const name = identity?.handle || t('shell.accountFallback')
  const detail = identity?.detailKey ? t(identity.detailKey) : ''
  const label = [name, detail].filter(Boolean).join(', ')

  return (
    <a
      href={ROUTE.SETTINGS_PROFILE}
      aria-label={label ? `${label}. ${t('shell.openProfile')}` : t('shell.openProfile')}
      className="focus-ring border-border-strong bg-card hover:bg-secondary hidden items-center gap-2 rounded-full border py-1 pr-4 pl-1 transition-colors sm:flex"
    >
      <Avatar
        handle={name}
        imageUrl={identity?.imageUrl}
        placeholder={!identity?.imageUrl}
        size="sm"
      />
      {identity === undefined ? (
        <span aria-hidden="true" className="flex flex-col gap-1">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-2.5 w-16" />
        </span>
      ) : (
        <span className="max-w-48 text-left leading-tight">
          <span className="text-label block truncate font-medium">{name}</span>
          {detail ? (
            <span className="text-caption-sm text-muted-foreground block truncate">{detail}</span>
          ) : null}
        </span>
      )}
    </a>
  )
}

// The signed-in user, as a link to their profile. Not a menu. Shows the email until a name is set.
export function HeaderProfileLink() {
  return (
    <Providers>
      <HeaderProfileLinkInner />
    </Providers>
  )
}
