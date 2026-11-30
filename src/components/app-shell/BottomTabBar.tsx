import { BottomTabItem } from 'components/app-shell/BottomTabItem'
import { BottomTabMoreSheet } from 'components/app-shell/BottomTabMoreSheet'
import { GridIcon } from 'components/icons/GridIcon'
import { tabBarConfig } from 'config/nav-config'
import 'providers/i18n-config'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isPathActive } from 'utils/navigation/isPathActive'

interface BottomTabBarProps {
  pathname: string
}

export function BottomTabBar({ pathname }: BottomTabBarProps) {
  const { t } = useTranslation()
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <>
      <nav
        aria-label={t('shell.primaryNavigation')}
        className="border-border bg-background fixed inset-x-0 bottom-0 z-(--z-sticky) border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {tabBarConfig.map((tab) => (
            <li key={tab.labelKey}>
              <BottomTabItem
                href={tab.href}
                icon={tab.icon}
                label={t(tab.labelKey)}
                active={!moreOpen && isPathActive(pathname, tab.activePaths)}
              />
            </li>
          ))}
          <li>
            <BottomTabItem
              icon={GridIcon}
              label={t('shell.tabs.more')}
              active={moreOpen}
              onClick={() => setMoreOpen(true)}
            />
          </li>
        </ul>
      </nav>
      <BottomTabMoreSheet open={moreOpen} pathname={pathname} onClose={() => setMoreOpen(false)} />
    </>
  )
}
