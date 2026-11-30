import { createProfileStep } from 'features/onboarding/steps/profile/profileStep'
import type { CreateOnboardingStep } from 'features/onboarding/utils/onboardingStepDefinition'
import type { OnboardingStep } from 'schema-types/enum-values'

// The registration list of onboarding: one line per step the backend's `OnboardingStep` names. The flow walks them in
// `ONBOARDING_STEPS` order.
export const ONBOARDING_STEP_LIST: Record<OnboardingStep, CreateOnboardingStep> = {
  PROFILE: createProfileStep,
}
