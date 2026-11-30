import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

interface StepHeadingProps {
  icon: ReactNode
  stepNumber: number
  stepTitleKey: string
  subtitleKey: string
  titleKey: string
  totalSteps: number
}
// Moves focus to the title when the step changes, so a keyboard or screen-reader user lands on the new step
// instead of on a control that has just left the page. The first render keeps the page's own focus. Rendered once
// by the flow, not per step, so the change is seen here.
export function StepHeading({
  icon,
  stepNumber,
  stepTitleKey,
  subtitleKey,
  titleKey,
  totalSteps,
}: StepHeadingProps) {
  const { t } = useTranslation()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const shownTitleKey = useRef<string | null>(null)
  useEffect(() => {
    if (shownTitleKey.current !== null && shownTitleKey.current !== titleKey) {
      titleRef.current?.focus()
    }
    shownTitleKey.current = titleKey
  }, [titleKey])
  return (
    <div className="flex items-start gap-4">
      <span
        aria-hidden="true"
        className="bg-brand-soft text-brand-strong hidden size-10 shrink-0 items-center justify-center rounded-xl sm:flex [&_svg]:size-5"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-muted-foreground text-overline font-medium tracking-widest uppercase">
          {t('onboarding.progress.stepOf', { current: stepNumber, total: totalSteps })}
          <span className="md:hidden"> · {t(stepTitleKey)}</span>
        </p>
        <h1 className="text-heading mt-0.5 outline-none" ref={titleRef} tabIndex={-1}>
          {t(titleKey)}
        </h1>
        <p className="text-body-sm text-muted-foreground mt-1 max-w-prose">{t(subtitleKey)}</p>
      </div>
    </div>
  )
}
