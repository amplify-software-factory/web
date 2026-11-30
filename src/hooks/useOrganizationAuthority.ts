import { queryOptions, useQuery } from '@tanstack/react-query'
import { getOrganizationAccess } from 'api/organization-api'
import { QUERY_KEY } from 'const/query-keys'
import type { OrganizationAuthority } from 'schema-types/enum-values'

async function getOrganizationAuthority(): Promise<OrganizationAuthority | null> {
  const access = await getOrganizationAccess()
  return access?.authority ?? null
}

// The caller's authority decides which settings pages the nav lists. It rarely changes, so it stays fresh for 5 min.
export const organizationAuthorityQuery = queryOptions({
  queryFn: getOrganizationAuthority,
  queryKey: QUERY_KEY.ORGANIZATION_AUTHORITY,
  staleTime: 5 * 60_000,
})

export function useOrganizationAuthority() {
  return useQuery(organizationAuthorityQuery)
}
