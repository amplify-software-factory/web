import { useQuery } from '@tanstack/react-query'
import { getOrganizationAccess } from 'api/organization-api'
import { QUERY_KEY } from 'const/query-keys'
import {
  type OnboardingAccessState,
  resolveOnboardingAccess,
} from 'features/onboarding/utils/onboardingAccess'
export function useOnboardingAccess() {
  const query = useQuery({
    queryFn: getOrganizationAccess,
    queryKey: QUERY_KEY.ONBOARDING_ACCESS,
  })
  let access: OnboardingAccessState = { state: 'checking' }
  if (query.isError) {
    access = { state: 'failed' }
  } else if (query.isSuccess) {
    access = resolveOnboardingAccess(query.data)
  }
  return { access, retry: () => query.refetch() }
}
