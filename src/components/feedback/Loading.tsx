import { useTranslation } from 'react-i18next'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

interface LoadingProps {
  className?: string
}

export function Loading({ className }: LoadingProps) {
  const { t } = useTranslation()

  return (
    <p aria-live="polite" className={cn('text-muted-foreground text-sm', className)} role="status">
      {t('common.loading')}
      <span aria-hidden="true">
        <span className="loading-dot">.</span>
        <span className="loading-dot">.</span>
        <span className="loading-dot">.</span>
      </span>
    </p>
  )
}
