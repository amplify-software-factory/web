import { HeaderProfileLink } from 'components/app-shell/HeaderProfileLink'
import { HistoryNavigation } from 'components/app-shell/HistoryNavigation'
import { BellIcon } from 'components/icons/BellIcon'
import { ThemeToggle } from 'components/preferences/ThemeToggle'
import { ROUTE } from 'const/routes'
import { useRecentPages } from 'hooks/useRecentPages'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

const ROUND_CONTROL_CLASS = 'sm:size-10'

// TODO: replace with the unread notification count from the backend; the header shows this placeholder until then.
const PLACEHOLDER_UNREAD_COUNT = 3

interface AppHeaderProps {
  pathname: string
  title: string
  titleKey?: string
}

export function AppHeader({ pathname, title, titleKey }: AppHeaderProps) {
  const { t } = useTranslation()
  const recentPages = useRecentPages({ path: pathname, title, titleKey })
  const unread = PLACEHOLDER_UNREAD_COUNT

  return (
    <header className="border-border bg-background/90 sticky top-0 z-(--z-sticky) flex h-14 items-center gap-3 border-b px-4 backdrop-blur-md sm:px-6 lg:h-(--header-height) lg:px-8">
      <div className="hidden lg:block">
        <HistoryNavigation currentPath={pathname} recentPages={recentPages} />
      </div>
      <p className="font-heading text-subheading min-w-0 flex-1 truncate font-semibold">
        {titleKey ? t(titleKey) : title}
      </p>
      <div className="flex items-center gap-2">
        <ThemeToggle shape="pill" className={`hidden md:flex ${ROUND_CONTROL_CLASS}`} />
        <a
          href={ROUTE.NOTIFICATIONS}
          aria-label={
            unread > 0
              ? t('shell.notificationsUnread', { count: unread })
              : t('shell.notifications')
          }
          className="focus-ring border-border-strong bg-card text-muted-foreground hover:text-foreground relative flex size-11 touch-manipulation items-center justify-center rounded-full border transition-colors sm:size-10"
        >
          <BellIcon className="size-4.5" />
          {unread > 0 ? (
            <span
              aria-hidden="true"
              className="bg-brand ring-card absolute top-2.5 right-2.5 size-2 rounded-full ring-2"
            />
          ) : null}
        </a>
        <HeaderProfileLink />
      </div>
    </header>
  )
}
