import { ArrowRightIcon } from 'components/icons/ArrowRightIcon'
import { Button } from 'components/ui/Button'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

interface OnboardingFooterProps {
  busy: boolean
  canGoBack: boolean
  continueKey: string
  errorKey: string | null
  formId: string
  onBack: () => void
  onRetry: (() => void) | null
  saving: boolean
  // The current step's own line beside the saving state.
  status: ReactNode
}
// Continue submits the step's form (`form` attribute), so Enter in a field and the button run the same validation.
export function OnboardingFooter({
  busy,
  canGoBack,
  continueKey,
  errorKey,
  formId,
  onBack,
  onRetry,
  saving,
  status,
}: OnboardingFooterProps) {
  const { t } = useTranslation()
  return (
    <footer className="border-border bg-card flex h-16 shrink-0 items-center gap-3 border-t px-4 sm:px-6 lg:px-8">
      <Button disabled={!canGoBack || busy} onClick={onBack} variant="ghost">
        {t('onboarding.actions.back')}
      </Button>
      {errorKey ? (
        <div className="flex min-w-0 flex-1 items-center justify-center gap-3" role="alert">
          <p className="text-caption text-negative">{t(errorKey)}</p>
          {onRetry ? (
            <Button disabled={busy} onClick={onRetry} size="sm" variant="secondary">
              {t('onboarding.save.retry')}
            </Button>
          ) : null}
        </div>
      ) : (
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-3 sm:flex">
          {status}
          {saving ? (
            <span aria-live="polite" className="text-caption-sm text-muted-foreground">
              {t('onboarding.save.saving')}
            </span>
          ) : null}
        </div>
      )}
      <Button className="ml-auto" disabled={busy} form={formId} type="submit">
        {t(continueKey)}
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </footer>
  )
}
