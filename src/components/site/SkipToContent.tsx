import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'
export function SkipToContent() {
  const { t } = useTranslation()
  return (
    <a
      href="#main"
      className="focus:bg-primary focus:text-label focus:text-primary-foreground sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-(--z-overlay) focus:rounded-md focus:px-3 focus:py-2"
    >
      {t('shell.skipToContent')}
    </a>
  )
}
