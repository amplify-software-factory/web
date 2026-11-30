import { CheckIcon } from 'components/icons/CheckIcon'
import { useTranslation } from 'react-i18next'
import { ONBOARDING_STEPS, type OnboardingStep } from 'schema-types/enum-values'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

interface StepProgressProps {
  furthestIndex: number
  labelKeys: string[]
  onSelect: (step: OnboardingStep) => void
  stepIndex: number
}
// The steps in order. Any step already reached can be reopened (nothing is required, so nothing gates it);
// steps not yet reached are disabled.
export function StepProgress({ furthestIndex, labelKeys, onSelect, stepIndex }: StepProgressProps) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('onboarding.progress.label')} className="hidden md:block">
      <ol className="flex items-center">
        {ONBOARDING_STEPS.map((step, index) => {
          const completed = index < stepIndex
          const current = index === stepIndex
          return (
            <li className="flex items-center" key={step}>
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'mx-1.5 h-px w-5 transition-colors duration-300 lg:w-8',
                    index <= stepIndex ? 'bg-foreground' : 'bg-border-strong',
                  )}
                />
              ) : null}
              <button
                aria-current={current ? 'step' : undefined}
                className={cn(
                  'focus-ring text-label flex items-center gap-2 rounded-full p-1 transition-colors disabled:cursor-default lg:pr-3',
                  current
                    ? 'bg-secondary text-foreground pr-3'
                    : 'text-muted-foreground enabled:hover:text-foreground',
                )}
                disabled={index > furthestIndex}
                onClick={() => onSelect(step)}
                type="button"
              >
                <span
                  className={cn(
                    'text-caption-sm flex size-6 items-center justify-center rounded-full border font-mono font-semibold tabular-nums transition-colors duration-300',
                    completed && 'border-foreground bg-foreground text-background',
                    current && 'border-brand bg-brand text-brand-foreground',
                    !(completed || current) && 'border-border-strong',
                  )}
                >
                  {completed ? <CheckIcon className="size-3" /> : index + 1}
                </span>
                <span className={cn('whitespace-nowrap', !current && 'hidden lg:inline')}>
                  {t(labelKeys[index])}
                  {completed ? (
                    <span className="sr-only"> ({t('onboarding.progress.completed')})</span>
                  ) : null}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
