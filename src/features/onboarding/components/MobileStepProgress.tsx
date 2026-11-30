import { ONBOARDING_STEPS } from 'schema-types/enum-values'
import { cn } from 'utils/styles/cn'

interface MobileStepProgressProps {
  stepIndex: number
}
// One bar per step above the step on phones, where the step list in the header is hidden.
export function MobileStepProgress({ stepIndex }: MobileStepProgressProps) {
  return (
    <div
      aria-hidden="true"
      className="grid shrink-0 auto-cols-fr grid-flow-col gap-1 px-4 pt-2 md:hidden"
    >
      {ONBOARDING_STEPS.map((step, index) => (
        <span
          className={cn('h-1 rounded-full', index <= stepIndex ? 'bg-brand' : 'bg-secondary')}
          key={step}
        />
      ))}
    </div>
  )
}
