import { Skeleton } from 'components/ui/Skeleton'
import {
  canOpenSettingsPage,
  SETTINGS_NAV_GROUPS,
  SETTINGS_PAGES,
} from 'features/settings/utils/settingsPages'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'
import type { OrganizationAuthority } from 'schema-types/enum-values'
import { cn } from 'utils/styles/cn'

const NAV_ITEM_BASE_CLASS =
  'focus-ring flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-body transition-colors'

// Stands in for the pages that depend on the caller's authority while it loads; the open pages are already listed.
function RestrictedPagesSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-1">
      <Skeleton className="mx-3 mb-2 h-3 w-24" />
      {[0, 1, 2].map((row) => (
        <div className="flex h-9 items-center gap-2.5 px-3" key={row}>
          <Skeleton className="size-4 shrink-0" />
          <Skeleton className="h-3.5 w-32" />
        </div>
      ))}
    </div>
  )
}

interface SettingsNavProps {
  activeHref: string
  authority: OrganizationAuthority | null | undefined
}

export function SettingsNav({ activeHref, authority }: SettingsNavProps) {
  const { t } = useTranslation()
  const visiblePages = SETTINGS_PAGES.filter((item) => canOpenSettingsPage(item, authority))
  return (
    <nav aria-label={t('settings.navLabel')} className="flex flex-col gap-5">
      {SETTINGS_NAV_GROUPS.map((group) => {
        const groupPages = visiblePages.filter((item) => item.group === group.key)
        if (groupPages.length === 0) {
          return null
        }
        return (
          <div className="flex flex-col gap-1" key={group.key}>
            <p className="text-muted-foreground text-overline px-3 pb-1 font-semibold tracking-wide uppercase">
              {t(group.labelKey)}
            </p>
            {groupPages.map((item) => {
              const ItemIcon = item.icon
              const active = item.href === activeHref
              return (
                <a
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    NAV_ITEM_BASE_CLASS,
                    active
                      ? 'bg-brand-soft text-brand-strong font-medium'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                  href={item.href}
                  key={item.href}
                >
                  <ItemIcon className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate">{t(item.labelKey)}</span>
                </a>
              )
            })}
          </div>
        )
      })}
      {authority === undefined ? <RestrictedPagesSkeleton /> : null}
    </nav>
  )
}
