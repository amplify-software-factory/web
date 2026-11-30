import { BellIcon } from 'components/icons/BellIcon'
import { OverviewIcon } from 'components/icons/OverviewIcon'
import { SettingsIcon } from 'components/icons/SettingsIcon'
import { ROUTE } from 'const/routes'
import type { ComponentType } from 'react'
export type NavIcon = ComponentType<{ 'aria-hidden'?: boolean | 'true'; className?: string }>

// The sidebar renders an item with its own component when it has one, and with `SidebarItem` otherwise.
type NavItemComponent = ComponentType<{ item: NavItemConfig; pathname: string }>
// The registration lists of the navigation: one entry per page. Labels are i18n keys, resolved with t() where they
// render: core pages in shell.json, product pages in product.json.
export interface NavItemConfig {
  component?: NavItemComponent
  href: string
  icon: NavIcon
  labelKey: string
  subtitleKey?: string
}
export interface NavGroupConfig {
  items: NavItemConfig[]
  labelKey: string
}
export interface TabBarItemConfig {
  activePaths: string[]
  href: string
  icon: NavIcon
  labelKey: string
}
export const navGroupsConfig: NavGroupConfig[] = [
  {
    items: [{ href: ROUTE.HOME, icon: OverviewIcon, labelKey: 'shell.nav.home' }],
    labelKey: 'shell.groups.overview',
  },
]
export const tabBarConfig: TabBarItemConfig[] = [
  { activePaths: [ROUTE.HOME], href: ROUTE.HOME, icon: OverviewIcon, labelKey: 'shell.tabs.home' },
  {
    activePaths: [ROUTE.NOTIFICATIONS],
    href: ROUTE.NOTIFICATIONS,
    icon: BellIcon,
    labelKey: 'shell.tabs.notifications',
  },
  {
    activePaths: [ROUTE.SETTINGS_ROOT],
    href: ROUTE.SETTINGS_PROFILE,
    icon: SettingsIcon,
    labelKey: 'shell.tabs.settings',
  },
]
