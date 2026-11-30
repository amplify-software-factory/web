import type { NavIcon } from 'config/nav-config'
import { cn } from 'utils/styles/cn'

interface BottomTabItemProps {
  active: boolean
  href?: string
  icon: NavIcon
  label: string
  onClick?: () => void
}

const TAB_CLASS =
  'focus-ring flex min-h-14 w-full flex-col items-center justify-center gap-1 py-2 text-caption-sm transition-colors'

// A link when it has an `href`, a button (the "More" sheet trigger) when it has `onClick`.
export function BottomTabItem({ active, href, icon: Icon, label, onClick }: BottomTabItemProps) {
  const content = (
    <>
      <span
        className={cn(
          'flex h-7 w-14 items-center justify-center rounded-full transition-colors',
          active ? 'bg-brand-soft text-brand-strong' : 'text-muted-foreground',
        )}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className={cn('font-medium', active ? 'text-foreground' : 'text-muted-foreground')}>
        {label}
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} aria-current={active ? 'page' : undefined} className={TAB_CLASS}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" aria-expanded={active} onClick={onClick} className={TAB_CLASS}>
      {content}
    </button>
  )
}
