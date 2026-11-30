import { useQuery } from '@tanstack/react-query'
import { getSignedInUserId } from 'api/user-api'
import { QUERY_KEY } from 'const/query-keys'
export function useSignedInUserId() {
  return useQuery({
    queryFn: getSignedInUserId,
    queryKey: QUERY_KEY.SIGNED_IN_USER_ID,
  })
}
