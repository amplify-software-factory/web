import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createOnboardingOrganization } from 'api/organization-onboarding-api'
import { QUERY_KEY_ROOT } from 'const/query-keys'
import { ensureOnboardingOrganization } from 'features/onboarding/utils/ensureOnboardingOrganization'
import { useEffect, useRef } from 'react'

// Creates the caller's organization, once, as soon as `needed` is true. No name is required: the backend takes the
// origin from the sign-up location and the user fills the rest in the Company step.
export function useEnsureOnboardingOrganization(needed: boolean) {
  const queryClient = useQueryClient()
  const startedRef = useRef(false)
  const { isError, mutate } = useMutation({
    mutationFn: () => ensureOnboardingOrganization(createOnboardingOrganization),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY_ROOT.ORGANIZATION }),
  })
  useEffect(() => {
    if (needed && !startedRef.current) {
      startedRef.current = true
      mutate()
    }
  }, [needed, mutate])
  return { failed: isError, retry: () => mutate() }
}
