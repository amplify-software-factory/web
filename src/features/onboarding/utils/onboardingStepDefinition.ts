import type { QueryClient } from '@tanstack/react-query'
import type {
  OnboardingCompletionArguments,
  OnboardingProfile,
} from 'api/organization-onboarding-api'
import type { OnboardingMode } from 'features/onboarding/utils/onboardingAccess'
import type { ReactNode } from 'react'
import type { OnboardingStep } from 'schema-types/enum-values'

// Every step's form values in this visit, keyed by step. Each step reads its own value and may read another step's.
export type OnboardingAnswers = Record<OnboardingStep, unknown>

// What a step is made with, once per visit of the onboarding page.
export interface OnboardingStepVisit {
  mode: OnboardingMode
  // The profile as the visit opened it. Later reads arrive through `OnboardingStepProps.profile`.
  profile: OnboardingProfile
  queryClient: QueryClient
  // Shows the step's own message for a failed save, instead of the generic one with a retry; null clears it.
  setSaveErrorKey: (key: string | null) => void
}

interface OnboardingStepProps {
  answers: OnboardingAnswers
  formId: string
  // Every change, with the field that changed. The flow keeps the value and schedules the step's save.
  onChange: (value: unknown, changedField?: string) => void
  // The step's form submits through this, so Continue and Enter run the same validation.
  onContinue: () => Promise<void>
  profile: OnboardingProfile
}

export interface OnboardingStepDefinition {
  // The continue label of the step before this one, when it differs from Continue.
  continueToKey?: string
  // On the last step: what completing records. Null means the visit has nothing to record, so review just closes.
  finishArguments?: (
    answers: OnboardingAnswers,
    profile: OnboardingProfile,
  ) => OnboardingCompletionArguments | null
  // Shown in the footer beside the saving state.
  footerStatus?: (profile: OnboardingProfile) => ReactNode
  icon: ReactNode
  initialValue: unknown
  labelKey: string
  // The step's form. A function, not a component, so a step can close over what it made for this visit.
  render: (props: OnboardingStepProps) => ReactNode
  // Writes the value. A step without one only keeps its value for the others.
  save?: (value: unknown) => Promise<void>
  // True when leaving the step must save its value even if nothing changed.
  saveOnLeave?: (profile: OnboardingProfile) => boolean
  subtitleKey: string
  // Fields whose edits are saved after a pause in typing; every other change saves at once.
  textFields?: readonly string[]
  titleKey: string
  widthClass: string
}

export type CreateOnboardingStep = (visit: OnboardingStepVisit) => OnboardingStepDefinition
