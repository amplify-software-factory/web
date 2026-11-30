import { useQueryClient } from '@tanstack/react-query'
import { accountSummaryQuery } from 'hooks/useAccountSummary'
import { organizationAuthorityQuery } from 'hooks/useOrganizationAuthority'
import { useEffect } from 'react'

// A failed prefetch is not shown: the settings page runs the same query and shows its own error with a retry.
function ignoreError(): void {}

// Loads the settings account card and the caller's authority (which decides the settings nav) as soon as the app
// shell mounts, on any page. Both reuse the organization and user requests the sidebar and header make at the same
// moment, so this adds no request, and opening Settings later paints from the cache.
export function usePrefetchAccountQueries(): void {
  const queryClient = useQueryClient()

  useEffect(() => {
    queryClient.query(organizationAuthorityQuery).catch(ignoreError)
    queryClient.query(accountSummaryQuery).catch(ignoreError)
  }, [queryClient])
}
