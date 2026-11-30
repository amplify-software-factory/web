import { useQuery } from '@tanstack/react-query'
import { getOnboardingProfile } from 'api/organization-onboarding-api'
import { QUERY_KEY } from 'const/query-keys'

export function useOnboardingProfile(enabled: boolean) {
  return useQuery({
    enabled,
    queryFn: getOnboardingProfile,
    queryKey: QUERY_KEY.ONBOARDING_PROFILE,
  })
}
