import type { OrganizationAccess } from 'api/organization-api'

// Review is for a finished onboarding: same steps, saved answers, and the status never changes (Completed is final).
export type OnboardingMode = 'review' | 'setup'
export type OnboardingAccessState =
  | { mode: OnboardingMode; state: 'allowed' }
  | { state: 'checking' }
  | { state: 'denied' }
  | { state: 'failed' }

// A caller with no organization yet may set one up: the onboarding gate creates it. A member or an invited,
// suspended or removed caller is turned away.
export function resolveOnboardingAccess(access: OrganizationAccess | null): OnboardingAccessState {
  if (access === null) {
    return { mode: 'setup', state: 'allowed' }
  }
  const mayRun =
    access.membershipStatus === 'ACTIVE' &&
    (access.authority === 'OWNER' || access.authority === 'ADMIN')
  if (!mayRun) {
    return { state: 'denied' }
  }
  return { mode: access.onboardingStatus === 'COMPLETED' ? 'review' : 'setup', state: 'allowed' }
}
