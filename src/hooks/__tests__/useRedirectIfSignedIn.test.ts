import { act, renderHook } from '@testing-library/react'
import { getCurrentUser } from 'aws-amplify/auth'
import { useRedirectIfSignedIn } from 'hooks/useRedirectIfSignedIn'
import { goToAfterSignIn } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('aws-amplify/auth', () => ({ getCurrentUser: vi.fn() }))
vi.mock('services/navigation', () => ({ goToAfterSignIn: vi.fn() }))
beforeEach(() => {
  vi.clearAllMocks()
})
afterEach(() => {
  vi.restoreAllMocks()
})
describe('useRedirectIfSignedIn', () => {
  it('sends on a visitor with stored tokens', async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({} as never)
    renderHook(() => useRedirectIfSignedIn())
    await act(async () => {})
    expect(goToAfterSignIn).toHaveBeenCalledTimes(1)
  })
  it('leaves a signed-out visitor on the form', async () => {
    vi.mocked(getCurrentUser).mockRejectedValue(new Error('UserUnAuthenticatedException'))
    renderHook(() => useRedirectIfSignedIn())
    await act(async () => {})
    expect(goToAfterSignIn).not.toHaveBeenCalled()
  })
})
