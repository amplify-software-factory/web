// @vitest-environment node
import { BackendError } from 'api/backend-error'
import { ensureOnboardingOrganization } from 'features/onboarding/utils/ensureOnboardingOrganization'
import { describe, expect, it, vi } from 'vitest'

describe('ensureOnboardingOrganization', () => {
  it('creates the organization', async () => {
    const create = vi.fn().mockResolvedValue('org-new')
    await expect(ensureOnboardingOrganization(create)).resolves.toBeUndefined()
    expect(create).toHaveBeenCalledTimes(1)
  })
  it('accepts a caller who already belongs to an organization', async () => {
    const create = vi
      .fn()
      .mockRejectedValue(
        new BackendError('createOrganization failed', 'USER_ALREADY_IN_ORGANIZATION'),
      )
    await expect(ensureOnboardingOrganization(create)).resolves.toBeUndefined()
  })
  it('rethrows any other failure', async () => {
    const failure = new BackendError('createOrganization failed', 'INTERNAL')
    await expect(ensureOnboardingOrganization(vi.fn().mockRejectedValue(failure))).rejects.toBe(
      failure,
    )
  })
})
