import { useMutation } from '@tanstack/react-query'
import { updateProfile } from 'api/user-api'

export function useUpdateProfile() {
  return useMutation({ mutationFn: updateProfile })
}
