import { RecentPagesMenu } from 'components/app-shell/RecentPagesMenu'
import { ChevronDownIcon } from 'components/icons/ChevronDownIcon'
import type { RecentPage } from 'services/recent-pages'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

const BUTTON_CLASS =
  'focus-ring flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground'

interface HistoryNavigationProps {
  currentPath: string
  recentPages: RecentPage[]
}

// Back, forward and the list of recent pages, in one pill.
export function HistoryNavigation({ currentPath, recentPages }: HistoryNavigationProps) {
  const { t } = useTranslation()

  function handleBack() {
    window.history.back()
  }

  function handleForward() {
    window.history.forward()
  }

  return (
    <div className="border-border bg-card flex items-center rounded-full border p-0.5">
      <button
        type="button"
        aria-label={t('shell.back')}
        onClick={handleBack}
        className={BUTTON_CLASS}
      >
        <ChevronDownIcon className="size-4 rotate-90" />
      </button>
      <button
        type="button"
        aria-label={t('shell.forward')}
        onClick={handleForward}
        className={BUTTON_CLASS}
      >
        <ChevronDownIcon className="size-4 -rotate-90" />
      </button>
      <RecentPagesMenu currentPath={currentPath} pages={recentPages} />
    </div>
  )
}
