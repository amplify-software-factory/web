import logoDark from 'assets/logo/logo-dark.png'
import logoLight from 'assets/logo/logo-light.png'
import { SidebarFooter } from 'components/app-shell/SidebarFooter'
import { SidebarNav } from 'components/app-shell/SidebarNav'
import { projectConfig } from 'config/project-config'
import { ROUTE } from 'const/routes'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

interface SidebarProps {
  pathname: string
}

export function Sidebar({ pathname }: SidebarProps) {
  const { t } = useTranslation()

  return (
    <aside
      aria-label={t('shell.mainNavigation')}
      className="scrollbar-hide border-sidebar-border bg-sidebar text-sidebar-foreground sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r px-3 lg:flex"
    >
      <a
        href={ROUTE.HOME}
        aria-label={projectConfig.displayName}
        className="focus-ring my-8 flex w-fit rounded-sm px-3"
      >
        <img
          alt=""
          className="h-7 w-auto dark:hidden"
          height={logoDark.height}
          src={logoDark.src}
          width={logoDark.width}
        />
        <img
          alt=""
          className="hidden h-7 w-auto dark:block"
          height={logoLight.height}
          src={logoLight.src}
          width={logoLight.width}
        />
      </a>
      <SidebarNav pathname={pathname} />
      <div className="mt-auto">
        <SidebarFooter />
      </div>
    </aside>
  )
}
