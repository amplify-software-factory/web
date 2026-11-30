import { ensureAccountProvisioned } from 'api/account-api'
import { getSignedInUserId } from 'api/user-api'
import { logger } from 'services/logger'

// WARNING: provisioning has its own catch. The credentials were already accepted, so an escaping failure
// would count against the sign-in lockout; entry proceeds and the next sign-in repairs.
export async function completeSignIn(): Promise<string> {
  try {
    return (await ensureAccountProvisioned()).userId
  } catch {
    logger.error('account provisioning failed after sign-in')
    return await getSignedInUserId()
  }
}
