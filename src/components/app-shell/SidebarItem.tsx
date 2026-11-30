import type { NavItemConfig } from 'config/nav-config'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'
import { isPathActive } from 'utils/navigation/isPathActive'
import { cn } from 'utils/styles/cn'

interface SidebarItemProps {
  item: NavItemConfig
  pathname: string
}

export function SidebarItem({ item, pathname }: SidebarItemProps) {
  const { t } = useTranslation()
  const active = isPathActive(pathname, [item.href])
  const Icon = item.icon

  return (
    <a
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'focus-ring text-body-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground relative flex items-center gap-3 rounded-lg px-3 py-2 font-medium transition-colors',
        active && 'bg-brand-soft text-brand-strong hover:bg-brand-soft hover:text-brand-strong',
      )}
    >
      {active ? (
        <span
          aria-hidden="true"
          className="bg-brand absolute top-1/2 left-0 h-5 w-1 -translate-x-1 -translate-y-1/2 rounded-full"
        />
      ) : null}
      <Icon className="size-4.5 shrink-0" aria-hidden="true" />
      <span className="min-w-0 truncate">{t(item.labelKey)}</span>
    </a>
  )
}
