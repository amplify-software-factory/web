import { useQuery } from '@tanstack/react-query'
import { readOrganizationView } from 'api/organization-api'
import { QUERY_KEY } from 'const/query-keys'
import type { OrganizationMembershipStatus } from 'schema-types/enum-values'
import { getAssetUrl } from 'utils/assets/getAssetUrl'

export interface NavOrganizationView {
  imageUrl: string | null
  membershipStatus: OrganizationMembershipStatus | null
  name: string
}

async function getNavOrganizationView(): Promise<NavOrganizationView | null> {
  const organization = await readOrganizationView()
  if (!organization) {
    return null
  }
  return {
    imageUrl: getAssetUrl(organization.logo?.uri),
    membershipStatus: organization.callerAccess?.membershipStatus ?? null,
    name: organization.name ?? '',
  }
}

// The caller's organization for the sidebar footer. `undefined` while it loads (show a skeleton), `null` for a user
// with no organization or when the read failed (show nothing).
export function useNavOrganization(): NavOrganizationView | null | undefined {
  const organizationQuery = useNavOrganizationQuery()
  if (organizationQuery.isPending) {
    return undefined
  }
  return organizationQuery.data ?? null
}

// True only when the read succeeded and the caller belongs to no organization; a failed read is not that.
export function useHasNoOrganization(): boolean {
  const organizationQuery = useNavOrganizationQuery()
  return organizationQuery.isSuccess && organizationQuery.data === null
}

function useNavOrganizationQuery() {
  return useQuery({
    queryFn: getNavOrganizationView,
    queryKey: QUERY_KEY.NAV_ORGANIZATION,
    retry: false,
  })
}
