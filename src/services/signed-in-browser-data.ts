import { clearNavIdentityCache } from 'services/nav-identity-cache'
import { clearRecentPages } from 'services/recent-pages'

// Everything this browser keeps about the signed-in user, outside Amplify's own token store. Device preferences
// (theme, language, folded nav groups, the last email typed on the auth pages) stay: they belong to the device, not the account.
export function clearSignedInBrowserData(): void {
  clearNavIdentityCache()
  clearRecentPages()
}
