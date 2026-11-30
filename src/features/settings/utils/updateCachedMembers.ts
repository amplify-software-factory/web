import type { QueryClient } from '@tanstack/react-query'
import type { OrganizationMember } from 'api/organization-member-api'
import { QUERY_KEY } from 'const/query-keys'

// The member list reads a GSI that can still return the state from before a write. A write is therefore put
// straight into the cache. A refetch right after it would bring the old state back.
export function updateCachedMembers(
  queryClient: QueryClient,
  update: (cached: OrganizationMember[]) => OrganizationMember[],
): void {
  queryClient.setQueryData<OrganizationMember[]>(QUERY_KEY.SETTINGS_MEMBERS, (cached) =>
    cached ? update(cached) : cached,
  )
}
