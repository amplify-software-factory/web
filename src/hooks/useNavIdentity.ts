import { useQuery } from '@tanstack/react-query'
import { getNavIdentity } from 'api/user-api'
import { QUERY_KEY } from 'const/query-keys'
import { useEffect, useState } from 'react'
import {
  clearNavIdentityCache,
  type NavIdentityView,
  readNavIdentityCache,
  writeNavIdentityCache,
} from 'services/nav-identity-cache'
import { getAssetUrl } from 'utils/assets/getAssetUrl'

async function getNavIdentityView(): Promise<NavIdentityView> {
  try {
    const identity = await getNavIdentity()
    if (!identity) {
      throw new Error('getNavIdentity: no user record')
    }

    const view: NavIdentityView = {
      // The email stands in until the user sets a name.
      handle: identity.fullName || identity.loginId || '',
      imageUrl: getAssetUrl(identity.profileImage?.uri),
      notificationUnreadCount: identity.unreadNotificationCount ?? 0,
    }
    writeNavIdentityCache(view)
    return view
  } catch (error) {
    clearNavIdentityCache()
    throw error
  }
}

// The last signed-in view paints the avatar and badges on a full page load while the fresh read runs.
// `undefined` while loading with nothing cached (show a skeleton), `null` when the read failed (show nothing).
export function useNavIdentity(): NavIdentityView | null | undefined {
  const [cachedView, setCachedView] = useState<NavIdentityView | null | undefined>(undefined)

  const identityQuery = useQuery({
    queryFn: getNavIdentityView,
    queryKey: QUERY_KEY.NAV_IDENTITY,
    retry: false,
  })

  // NOTE: read after mount, never during render: the server HTML has no identity, so a render-time read
  // would mismatch on hydration.
  useEffect(() => {
    setCachedView(readNavIdentityCache() ?? undefined)
  }, [])

  if (identityQuery.isError) {
    return null
  }
  return identityQuery.data ?? cachedView
}
