import { getCurrentUser } from 'aws-amplify/auth'
import { useEffect, useState } from 'react'
import { goToSignIn } from 'services/navigation'

type AuthState = 'authenticated' | 'checking' | 'redirecting'

// WARNING: `getCurrentUser`, not `fetchAuthSession` (frontend §6.6) — the latter makes even a signed-out
// visitor wait on an identity-pool round trip just to be redirected.
export function useRequireAuth(): AuthState {
  const [state, setState] = useState<AuthState>('checking')

  useEffect(() => {
    let active = true

    const returnPath = `${window.location.pathname}${window.location.search}`

    async function check() {
      try {
        await getCurrentUser()
      } catch {
        if (active) {
          setState('redirecting')
          goToSignIn(returnPath)
        }
        return
      }
      if (active) {
        setState('authenticated')
      }
    }

    void check()

    return () => {
      active = false
    }
  }, [])

  return state
}
