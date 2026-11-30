import { SidebarFooter } from 'components/app-shell/SidebarFooter'
import { SidebarNav } from 'components/app-shell/SidebarNav'
import { CloseIcon } from 'components/icons/CloseIcon'
import { LocaleToggle } from 'components/preferences/LocaleToggle'
import { ThemeToggle } from 'components/preferences/ThemeToggle'
import 'providers/i18n-config'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

interface BottomTabMoreSheetProps {
  onClose: () => void
  open: boolean
  pathname: string
}

// Phone navigation: the sidebar's groups in a bottom sheet. A native modal dialog gives the focus trap and Esc.
export function BottomTabMoreSheet({ onClose, open, pathname }: BottomTabMoreSheetProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }
    if (open && !dialog.open) {
      dialog.showModal()
    }
    if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }
    // A click on the backdrop lands on the dialog itself, not on its content.
    function handleBackdropClick(event: Event) {
      if (event.target === dialog) {
        onClose()
      }
    }
    dialog.addEventListener('click', handleBackdropClick)
    return () => dialog.removeEventListener('click', handleBackdropClick)
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      aria-label={t('shell.tabs.more')}
      onClose={onClose}
      className="rounded-t-card border-border bg-sidebar text-sidebar-foreground shadow-pop backdrop:bg-media-overlay open:animate-sheet-up fixed inset-x-0 top-auto bottom-0 m-0 h-[86dvh] max-h-none w-full max-w-none flex-col border-t p-0 open:flex lg:hidden"
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <p className="font-heading text-heading font-semibold">{t('shell.tabs.more')}</p>
        <button
          type="button"
          aria-label={t('shell.close')}
          onClick={onClose}
          className="focus-ring bg-sidebar-accent flex size-11 items-center justify-center rounded-full"
        >
          <CloseIcon />
        </button>
      </div>
      <fieldset
        aria-label={t('shell.preferences')}
        className="flex items-center justify-between gap-3 px-4 pb-3"
      >
        <LocaleToggle />
        <ThemeToggle />
      </fieldset>
      <div className="scrollbar-hide flex-1 overflow-y-auto px-3">
        <SidebarNav pathname={pathname} />
      </div>
      <div className="px-3 pb-[env(safe-area-inset-bottom)]">
        <SidebarFooter />
      </div>
    </dialog>
  )
}
