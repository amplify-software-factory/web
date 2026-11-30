import { ClockIcon } from 'components/icons/ClockIcon'
import type { RecentPage } from 'services/recent-pages'
import 'providers/i18n-config'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from 'utils/styles/cn'

interface RecentPagesMenuProps {
  currentPath: string
  pages: RecentPage[]
}

export function RecentPagesMenu({ currentPath, pages }: RecentPagesMenuProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label={t('shell.recentPages')}
        disabled={pages.length < 2}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground flex size-8 items-center justify-center rounded-full transition-colors disabled:pointer-events-none disabled:opacity-30"
      >
        <ClockIcon />
      </button>
      {open ? (
        <div className="border-border bg-popover text-popover-foreground shadow-pop absolute top-10 left-0 z-(--z-overlay) w-64 rounded-2xl border p-1">
          <p className="text-caption-sm text-muted-foreground px-3 py-2 font-semibold tracking-wide uppercase">
            {t('shell.recentPages')}
          </p>
          {pages.map((page) => {
            const current = page.path === currentPath

            return (
              <a
                key={page.path}
                href={page.path}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'focus-ring text-body-sm hover:bg-secondary flex items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors',
                  current && 'bg-secondary font-medium',
                )}
              >
                <span className="truncate">{page.titleKey ? t(page.titleKey) : page.title}</span>
                {current ? (
                  <span className="text-caption-sm text-muted-foreground">
                    {t('shell.currentPage')}
                  </span>
                ) : null}
              </a>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
