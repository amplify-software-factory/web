import { type UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query'
import { signOut } from 'api/auth-api'
import { goToSignIn } from 'services/navigation'

export function useSignOut({ everywhere = false } = {}): UseMutationResult<void, Error, void> {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => signOut({ everywhere }),
    // Settled, not success: a failed token revocation (offline) still ends the session on this device, and the
    // full page load drops every in-memory cache with it.
    onSettled: () => {
      queryClient.clear()
      goToSignIn()
    },
  })
}
