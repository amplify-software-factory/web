import { LocaleToggle } from 'components/preferences/LocaleToggle'
import { ThemeToggle } from 'components/preferences/ThemeToggle'
import { Button } from 'components/ui/Button'
import { projectConfig } from 'config/project-config'
import { StepProgress } from 'features/onboarding/components/StepProgress'
import type { OnboardingMode } from 'features/onboarding/utils/onboardingAccess'
import { useTranslation } from 'react-i18next'
import type { OnboardingStep } from 'schema-types/enum-values'
import 'providers/i18n-config'

interface OnboardingHeaderProps {
  busy: boolean
  furthestIndex: number
  // Each step's progress label, in flow order.
  labelKeys: string[]
  mode: OnboardingMode
  onSelectStep: (step: OnboardingStep) => void
  onSkip: () => void
  stepIndex: number
}
export function OnboardingHeader({
  busy,
  furthestIndex,
  labelKeys,
  mode,
  onSelectStep,
  onSkip,
  stepIndex,
}: OnboardingHeaderProps) {
  const { t } = useTranslation()
  return (
    <header className="border-border bg-card flex h-16 shrink-0 items-center gap-2 border-b px-3 sm:gap-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
      <div className="flex shrink-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="bg-foreground text-background text-body flex size-10 items-center justify-center rounded-xl font-semibold"
        >
          {projectConfig.displayName.charAt(0)}
        </span>
        <div className="hidden leading-tight sm:block">
          <p className="text-label font-semibold">{projectConfig.displayName}</p>
          <p className="text-caption-sm text-muted-foreground">{t('onboarding.brand.subtitle')}</p>
        </div>
      </div>
      <StepProgress
        furthestIndex={furthestIndex}
        labelKeys={labelKeys}
        onSelect={onSelectStep}
        stepIndex={stepIndex}
      />
      <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 md:justify-self-end">
        <LocaleToggle
          className="[&_button[aria-pressed=true]]:bg-secondary [&_button[aria-pressed=true]]:text-foreground border-transparent bg-transparent"
          shape="pill"
        />
        <ThemeToggle className="border-transparent bg-transparent" shape="pill" />
        <Button
          className="border-border bg-transparent"
          disabled={busy}
          onClick={onSkip}
          variant="outline"
        >
          {t(mode === 'review' ? 'onboarding.actions.close' : 'onboarding.actions.skip')}
        </Button>
      </div>
    </header>
  )
}
