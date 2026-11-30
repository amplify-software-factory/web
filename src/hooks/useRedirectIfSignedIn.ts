import { getCurrentUser } from 'aws-amplify/auth'
import { useEffect } from 'react'
import { goToAfterSignIn } from 'services/navigation'
// For the auth pages: a signed-in visitor is sent on. The form renders meanwhile rather than waiting on the check.
// WARNING: `getCurrentUser`, not `fetchAuthSession` (frontend §6.6), so the check reads stored tokens with no network call.
export function useRedirectIfSignedIn(): void {
  useEffect(() => {
    let active = true
    async function check() {
      try {
        await getCurrentUser()
      } catch {
        return
      }
      if (active) {
        goToAfterSignIn()
      }
    }
    void check()
    return () => {
      active = false
    }
  }, [])
}
