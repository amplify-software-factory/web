import { renderHook, waitFor } from '@testing-library/react'
import { getCurrentUser } from 'aws-amplify/auth'
import { ROUTE } from 'const/routes'
import { useRequireAuth } from 'hooks/useRequireAuth'
import { goToSignIn } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('aws-amplify/auth', () => ({ getCurrentUser: vi.fn() }))
vi.mock('services/navigation', () => ({ goToSignIn: vi.fn() }))

beforeEach(() => {
  vi.clearAllMocks()
  window.history.pushState({}, '', ROUTE.HOME)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useRequireAuth', () => {
  it('reports authenticated for a signed-in visitor and does not redirect', async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({} as never)

    const { result } = renderHook(() => useRequireAuth())

    await waitFor(() => expect(result.current).toBe('authenticated'))
    expect(goToSignIn).not.toHaveBeenCalled()
  })

  it('sends a signed-out visitor to sign-in with the page they asked for', async () => {
    vi.mocked(getCurrentUser).mockRejectedValue(new Error('no user'))
    window.history.pushState({}, '', `${ROUTE.SETTINGS_PROFILE}?tab=1`)

    const { result } = renderHook(() => useRequireAuth())

    await waitFor(() => expect(result.current).toBe('redirecting'))
    expect(goToSignIn).toHaveBeenCalledWith(`${ROUTE.SETTINGS_PROFILE}?tab=1`)
  })
})
