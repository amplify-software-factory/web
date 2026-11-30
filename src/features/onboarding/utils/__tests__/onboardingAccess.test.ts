// @vitest-environment node
import { resolveOnboardingAccess } from 'features/onboarding/utils/onboardingAccess'
import { describe, expect, it } from 'vitest'

const owner = {
  authority: 'OWNER' as const,
  membershipStatus: 'ACTIVE' as const,
  onboardingStatus: 'IN_PROGRESS' as const,
  roleName: null,
}
describe('resolveOnboardingAccess', () => {
  it('lets an active owner or admin set up', () => {
    expect(resolveOnboardingAccess(owner)).toEqual({ mode: 'setup', state: 'allowed' })
    expect(resolveOnboardingAccess({ ...owner, authority: 'ADMIN' })).toEqual({
      mode: 'setup',
      state: 'allowed',
    })
  })
  it('opens review once onboarding is completed', () => {
    expect(resolveOnboardingAccess({ ...owner, onboardingStatus: 'COMPLETED' })).toEqual({
      mode: 'review',
      state: 'allowed',
    })
  })
  it('lets a caller with no organization yet set one up', () => {
    expect(resolveOnboardingAccess(null)).toEqual({ mode: 'setup', state: 'allowed' })
  })
  it('turns away members and suspended admins', () => {
    expect(resolveOnboardingAccess({ ...owner, authority: 'MEMBER' })).toEqual({ state: 'denied' })
    expect(resolveOnboardingAccess({ ...owner, membershipStatus: 'SUSPENDED' })).toEqual({
      state: 'denied',
    })
  })
})
