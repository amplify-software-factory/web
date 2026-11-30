import { useQueryClient } from '@tanstack/react-query'
import {
  completeOnboarding,
  type OnboardingProfile,
  recordOnboardingStep,
  skipOnboarding,
} from 'api/organization-onboarding-api'
import { QUERY_KEY_ROOT } from 'const/query-keys'
import { MobileStepProgress } from 'features/onboarding/components/MobileStepProgress'
import { OnboardingFooter } from 'features/onboarding/components/OnboardingFooter'
import { OnboardingHeader } from 'features/onboarding/components/OnboardingHeader'
import { StepHeading } from 'features/onboarding/components/StepHeading'
import { useOnboardingSteps } from 'features/onboarding/hooks/useOnboardingSteps'
import type { OnboardingMode } from 'features/onboarding/utils/onboardingAccess'
import type { OnboardingAnswers } from 'features/onboarding/utils/onboardingStepDefinition'
import { resolveStartStep } from 'features/onboarding/utils/resolveStartStep'
import { Fragment, useState } from 'react'
import { ONBOARDING_STEPS, type OnboardingStep } from 'schema-types/enum-values'
import { leaveOnboarding } from 'services/navigation'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

const STEP_FORM_ID = 'onboarding-step-form'
const SAVE_FAILED_KEY = 'onboarding.save.failed'
const FINISH_FAILED_KEY = 'onboarding.actions.finishFailed'
const SKIP_FAILED_KEY = 'onboarding.actions.skipFailed'

interface OnboardingFlowProps {
  mode: OnboardingMode
  profile: OnboardingProfile
}

// Walks the steps of `ONBOARDING_STEP_LIST` in order: heading, the step, and a footer that saves before moving on.
export function OnboardingFlow({ mode, profile }: OnboardingFlowProps) {
  const queryClient = useQueryClient()
  const { steps, ...saves } = useOnboardingSteps({ mode, profile })
  const reviewing = mode === 'review'
  const [answers, setAnswers] = useState<OnboardingAnswers>(
    () =>
      Object.fromEntries(
        ONBOARDING_STEPS.map((step) => [step, steps[step].initialValue]),
      ) as OnboardingAnswers,
  )
  const [step, setStep] = useState<OnboardingStep>(() => resolveStartStep(profile, mode))
  const [furthestIndex, setFurthestIndex] = useState(() =>
    reviewing
      ? ONBOARDING_STEPS.length - 1
      : Math.max(
          ONBOARDING_STEPS.indexOf(resolveStartStep(profile, mode)),
          profile.furthestStep ? ONBOARDING_STEPS.indexOf(profile.furthestStep) : 0,
        ),
  )
  const [actionErrorKey, setActionErrorKey] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const stepIndex = ONBOARDING_STEPS.indexOf(step)
  const current = steps[step]
  const onLastStep = stepIndex === ONBOARDING_STEPS.length - 1
  const nextStep = ONBOARDING_STEPS[stepIndex + 1]
  const lastStepKey = reviewing ? 'onboarding.actions.done' : 'onboarding.actions.openDashboard'
  const continueKey = onLastStep
    ? lastStepKey
    : (steps[nextStep].continueToKey ?? 'onboarding.actions.continue')
  const saveFailed = saves.saveStatus === 'error'
  const errorKey = actionErrorKey ?? (saveFailed ? (saves.saveErrorKey ?? SAVE_FAILED_KEY) : null)

  function handleChange(value: unknown, changedField?: string) {
    setAnswers((latest) => ({ ...latest, [step]: value }))
    saves.schedule(step, value, changedField)
  }
  // Saves what is typed before the step changes. A failed save keeps the user on the step.
  async function moveTo(next: OnboardingStep) {
    setActionErrorKey(null)
    if (current.saveOnLeave?.(profile)) {
      saves.schedule(step, answers[step])
    }
    if (!(await saves.flush())) {
      return
    }
    const nextIndex = ONBOARDING_STEPS.indexOf(next)
    if (!reviewing && nextIndex > furthestIndex) {
      try {
        await recordOnboardingStep(profile.organizationId, next)
      } catch {
        setActionErrorKey(SAVE_FAILED_KEY)
        return
      }
      setFurthestIndex(nextIndex)
    }
    setStep(next)
  }
  // Leaves onboarding with the organization queries refreshed, so the next page reads what this visit saved.
  async function leave() {
    await queryClient.invalidateQueries({ queryKey: QUERY_KEY_ROOT.ORGANIZATION })
    leaveOnboarding()
  }
  function handleBack() {
    void moveTo(ONBOARDING_STEPS[Math.max(stepIndex - 1, 0)])
  }
  async function handleContinue() {
    if (!onLastStep) {
      await moveTo(nextStep)
      return
    }
    await handleFinish()
  }
  // Setup completes onboarding. Review completes again only when the last step has something new to record.
  async function handleFinish() {
    setBusy(true)
    setActionErrorKey(null)
    try {
      if (!(await saves.flush())) {
        return
      }
      const completion = current.finishArguments?.(answers, profile) ?? (reviewing ? null : {})
      if (completion) {
        await completeOnboarding(profile.organizationId, completion)
      }
      await leave()
    } catch {
      setActionErrorKey(FINISH_FAILED_KEY)
    } finally {
      setBusy(false)
    }
  }
  async function handleSkip() {
    setBusy(true)
    setActionErrorKey(null)
    try {
      if (!(await saves.flush())) {
        return
      }
      if (!reviewing) {
        await skipOnboarding(profile.organizationId)
      }
      await leave()
    } catch {
      setActionErrorKey(SKIP_FAILED_KEY)
    } finally {
      setBusy(false)
    }
  }
  function handleRetry() {
    setActionErrorKey(null)
    saves.retry()
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <OnboardingHeader
        busy={busy}
        furthestIndex={furthestIndex}
        labelKeys={ONBOARDING_STEPS.map((each) => steps[each].labelKey)}
        mode={mode}
        onSelectStep={(next) => void moveTo(next)}
        onSkip={() => void handleSkip()}
        stepIndex={stepIndex}
      />
      <MobileStepProgress stepIndex={stepIndex} />
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <div
          className={cn(
            'animate-fade-in mx-auto my-auto flex w-full flex-col gap-5 px-4 py-6 sm:px-8',
            current.widthClass,
          )}
        >
          <StepHeading
            icon={current.icon}
            stepNumber={stepIndex + 1}
            stepTitleKey={current.labelKey}
            subtitleKey={current.subtitleKey}
            titleKey={current.titleKey}
            totalSteps={ONBOARDING_STEPS.length}
          />
          <Fragment key={step}>
            {current.render({
              answers,
              formId: STEP_FORM_ID,
              onChange: handleChange,
              onContinue: handleContinue,
              profile,
            })}
          </Fragment>
        </div>
      </div>
      <OnboardingFooter
        busy={busy}
        canGoBack={stepIndex > 0}
        continueKey={continueKey}
        errorKey={errorKey}
        formId={STEP_FORM_ID}
        onBack={handleBack}
        onRetry={saveFailed && !saves.saveErrorKey ? handleRetry : null}
        saving={saves.saveStatus === 'saving'}
        status={current.footerStatus?.(profile) ?? null}
      />
    </div>
  )
}
