import { refreshSession } from 'api/auth-api'
import { STORAGE_KEY } from 'const/storage-keys'
import { useEffect } from 'react'
import { readStorageItem, writeStorageItem } from 'services/browser-storage'
import { logger } from 'services/logger'
import { goToSignIn } from 'services/navigation'
import { clearSignedInBrowserData } from 'services/signed-in-browser-data'

const MIN_CHECK_GAP_MS = 60_000
const CHECK_INTERVAL_MS = 5 * 60_000

function isCheckDue(): boolean {
  const stored = readStorageItem(STORAGE_KEY.SESSION_CHECKED_AT)
  const checkedAt = stored.success && typeof stored.data === 'number' ? stored.data : 0
  return Date.now() - checkedAt >= MIN_CHECK_GAP_MS
}

async function checkSession(): Promise<void> {
  if (!isCheckDue()) {
    return
  }
  writeStorageItem(STORAGE_KEY.SESSION_CHECKED_AT, Date.now())
  try {
    if ((await refreshSession()) === 'ACTIVE') {
      return
    }
  } catch (error) {
    // NOTE: offline or a Cognito outage must never sign anyone out; the next check tries again.
    logger.warn('session check failed', { name: error instanceof Error ? error.name : 'unknown' })
    return
  }
  clearSignedInBrowserData()
  goToSignIn(`${window.location.pathname}${window.location.search}`, 'session-ended')
}

// Ends an open tab whose session Cognito no longer accepts (member removed or suspended, signed out everywhere):
// on page load, when the tab comes back, and every few minutes, at most once a minute across tabs.
export function useSessionWatch(): void {
  useEffect(() => {
    const handleVisible = () => {
      if (document.visibilityState === 'visible') {
        void checkSession()
      }
    }
    void checkSession()
    document.addEventListener('visibilitychange', handleVisible)
    window.addEventListener('focus', handleVisible)
    const interval = window.setInterval(handleVisible, CHECK_INTERVAL_MS)
    return () => {
      document.removeEventListener('visibilitychange', handleVisible)
      window.removeEventListener('focus', handleVisible)
      window.clearInterval(interval)
    }
  }, [])
}
