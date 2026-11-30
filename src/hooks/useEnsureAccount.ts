import { ensureAccountProvisioned } from 'api/account-api'
import { STORAGE_KEY } from 'const/storage-keys'
import { useEffect } from 'react'
import { logger } from 'services/logger'
import { readSessionFlag, writeSessionFlag } from 'services/session-flags'

// Repairs a signed-in account that was left without its user row (and, for that brand-new account, its organization),
// once per browser tab, silently. The provisioning call is safe to repeat. A failure leaves the flag
// unset so the next page load tries again.
export function useEnsureAccount(signedIn: boolean): void {
  useEffect(() => {
    if (!signedIn || readSessionFlag(STORAGE_KEY.ACCOUNT_PROVISIONED)) {
      return
    }
    ensureAccountProvisioned()
      .then(() => writeSessionFlag(STORAGE_KEY.ACCOUNT_PROVISIONED))
      .catch(() => logger.warn('account check on page load failed'))
  }, [signedIn])
}
