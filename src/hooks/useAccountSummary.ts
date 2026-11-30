import { queryOptions, useQuery } from '@tanstack/react-query'
import { getOrganizationAccess } from 'api/organization-api'
import { getNavIdentity } from 'api/user-api'
import { QUERY_KEY } from 'const/query-keys'
import { getAssetUrl } from 'utils/assets/getAssetUrl'

interface AccountSummary {
  imageUrl: string | null
  // The owner holds a role too (usually Admin), but the card names what they are: the owner.
  isOwner: boolean
  name: string
  roleName: string | null
}

async function getAccountSummary(): Promise<AccountSummary> {
  const [identity, access] = await Promise.all([getNavIdentity(), getOrganizationAccess()])
  return {
    imageUrl: getAssetUrl(identity?.profileImage?.uri),
    isOwner: access?.authority === 'OWNER',
    // The sign-in email stands in until a name is set, as in the header.
    name: identity?.fullName || identity?.loginId || '',
    roleName: access?.roleName ?? null,
  }
}

// The account card at the top of Settings (name, avatar, role). Rarely changes, so it stays fresh for 5 min; a
// profile save invalidates it.
export const accountSummaryQuery = queryOptions({
  queryFn: getAccountSummary,
  queryKey: QUERY_KEY.ACCOUNT_SUMMARY,
  staleTime: 5 * 60_000,
})

export function useAccountSummary() {
  return useQuery(accountSummaryQuery)
}
