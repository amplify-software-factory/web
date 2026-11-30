import { backendErrorCodeOf } from 'api/backend-error'

// Creates the caller's organization, or does nothing when they already belong to one.
export async function ensureOnboardingOrganization(create: () => Promise<unknown>): Promise<void> {
  try {
    await create()
  } catch (error) {
    if (backendErrorCodeOf(error) !== 'USER_ALREADY_IN_ORGANIZATION') {
      throw error
    }
  }
}
