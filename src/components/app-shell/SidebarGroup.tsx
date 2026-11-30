import { ChevronDownIcon } from 'components/icons/ChevronDownIcon'
import 'providers/i18n-config'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from 'utils/styles/cn'

interface SidebarGroupProps {
  children: ReactNode
  label: string
  onToggle: () => void
  open: boolean
}

export function SidebarGroup({ children, label, onToggle, open }: SidebarGroupProps) {
  const { t } = useTranslation()

  return (
    <div className="border-sidebar-border flex flex-col border-t pt-2 first:border-t-0 first:pt-0">
      <button
        type="button"
        aria-expanded={open}
        aria-label={t('shell.toggleGroup', { group: label })}
        onClick={onToggle}
        className="focus-ring text-muted-foreground text-overline hover:text-foreground flex items-center justify-between rounded-md px-3 py-1.5 uppercase transition-colors"
      >
        {label}
        <ChevronDownIcon className={cn('size-3.5 transition-transform', !open && '-rotate-90')} />
      </button>
      {open ? <div className="flex flex-col gap-0.5 pt-1">{children}</div> : null}
    </div>
  )
}
