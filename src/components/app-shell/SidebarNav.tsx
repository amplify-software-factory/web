import { SidebarGroup } from 'components/app-shell/SidebarGroup'
import { SidebarItem } from 'components/app-shell/SidebarItem'
import { navGroupsConfig } from 'config/nav-config'
import { useFoldedNavGroups } from 'hooks/useFoldedNavGroups'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'
import { isPathActive } from 'utils/navigation/isPathActive'

interface SidebarNavProps {
  pathname: string
}

export function SidebarNav({ pathname }: SidebarNavProps) {
  const { t } = useTranslation()
  const { folded, toggle } = useFoldedNavGroups()

  return (
    <nav aria-label={t('shell.pages')} className="flex flex-col gap-2 pb-4">
      {navGroupsConfig.map((group) => {
        const hasActive = group.items.some((item) => isPathActive(pathname, [item.href]))
        const open = hasActive || !folded.includes(group.labelKey)

        return (
          <SidebarGroup
            key={group.labelKey}
            label={t(group.labelKey)}
            open={open}
            onToggle={() => toggle(group.labelKey)}
          >
            {group.items.map((item) => {
              const Item = item.component ?? SidebarItem
              return <Item key={item.labelKey} item={item} pathname={pathname} />
            })}
          </SidebarGroup>
        )
      })}
    </nav>
  )
}
