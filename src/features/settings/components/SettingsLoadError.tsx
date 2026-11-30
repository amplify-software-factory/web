import { Button } from 'components/ui/Button'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

interface SettingsLoadErrorProps {
  message: string
  onRetry: () => void
}

export function SettingsLoadError({ message, onRetry }: SettingsLoadErrorProps) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-body-sm text-muted-foreground">{message}</p>
      <Button onClick={onRetry} size="sm" type="button" variant="outline">
        {t('common.retry')}
      </Button>
    </div>
  )
}
