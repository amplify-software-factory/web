import { useQuery } from '@tanstack/react-query'
import { getWorkspaceSetupSummary } from 'api/organization-onboarding-api'
import { QUERY_KEY } from 'const/query-keys'

export function useWorkspaceSetup() {
  return useQuery({
    queryFn: getWorkspaceSetupSummary,
    queryKey: QUERY_KEY.WORKSPACE_SETUP,
  })
}
