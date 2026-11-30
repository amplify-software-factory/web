import type { OnboardingProfile } from 'api/organization-onboarding-api'
import type { OnboardingMode } from 'features/onboarding/utils/onboardingAccess'
import { ONBOARDING_STEPS, type OnboardingStep } from 'schema-types/enum-values'

// Reopens where the user stopped while onboarding is unfinished. Not started and completed both open on the first step.
export function resolveStartStep(
  profile: Pick<OnboardingProfile, 'furthestStep' | 'status'> | null,
  mode: OnboardingMode,
): OnboardingStep {
  const unfinished = profile?.status === 'IN_PROGRESS' || profile?.status === 'SKIPPED'
  if (!profile || mode === 'review' || !unfinished || !profile.furthestStep) {
    return ONBOARDING_STEPS[0]
  }
  return profile.furthestStep
}
