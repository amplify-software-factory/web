import { useNavIdentity } from 'hooks/useNavIdentity'
import { Providers } from 'providers/Providers'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

interface NavBadgeProps {
  positionClass: string
}

function NavBadgeInner({ positionClass }: NavBadgeProps) {
  const { t } = useTranslation()

  const identity = useNavIdentity()

  const count = identity?.notificationUnreadCount

  if (!count || count <= 0) {
    return null
  }

  return (
    <>
      <span
        aria-hidden="true"
        className={`${positionClass} bg-primary text-badge text-primary-foreground ring-background absolute flex h-4 min-w-4 items-center justify-center rounded-full px-1 leading-none font-medium ring-2`}
      >
        {count > 9 ? '9+' : count}
      </span>
      <span aria-live="polite" className="sr-only">
        {t('shell.nav.unread', { count })}
      </span>
    </>
  )
}

export function NavBadge(props: NavBadgeProps) {
  return (
    <Providers>
      <NavBadgeInner {...props} />
    </Providers>
  )
}
