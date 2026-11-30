import { Button } from 'components/ui/Button'
import { RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ResendCodeButtonProps {
  onResend: () => void
  pending: boolean
  secondsLeft: number
}

export function ResendCodeButton({ onResend, pending, secondsLeft }: ResendCodeButtonProps) {
  const { t } = useTranslation()

  return (
    <Button disabled={pending || secondsLeft > 0} onClick={onResend} type="button" variant="ghost">
      <RefreshCw aria-hidden="true" />
      {secondsLeft > 0
        ? t('auth.common.resendIn', { seconds: secondsLeft })
        : t('auth.common.resend')}
    </Button>
  )
}
