import { useEnsureAccount } from 'hooks/useEnsureAccount'
import { useRequireAuth } from 'hooks/useRequireAuth'
import { useSessionWatch } from 'hooks/useSessionWatch'
import { configureAmplify } from 'providers/amplify-config'

configureAmplify()

// The authoritative half of the page guard: public/auth-gate.js only sees that tokens are stored, so a session
// whose refresh token expired or was revoked passes it. `getCurrentUser` tries the refresh and sends a visitor
// who is not signed in to /signin; `useSessionWatch` ends a tab whose session Cognito revoked;
// `useEnsureAccount` creates a missing user row or organization. Renders nothing.
export function AuthGuard(): null {
  const authState = useRequireAuth()
  useSessionWatch()
  useEnsureAccount(authState === 'authenticated')
  return null
}
