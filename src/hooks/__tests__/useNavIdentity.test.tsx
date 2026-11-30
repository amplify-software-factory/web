import { QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { getNavIdentity } from 'api/user-api'
import { useNavIdentity } from 'hooks/useNavIdentity'
import type { ReactNode } from 'react'
import { readNavIdentityCache, writeNavIdentityCache } from 'services/nav-identity-cache'
import { createTestQueryClient } from 'test/renderWithProviders'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/user-api', () => ({ getNavIdentity: vi.fn() }))
vi.mock('utils/assets/getAssetUrl', () => ({ getAssetUrl: () => null }))

const CACHED_VIEW = {
  handle: 'alice',
  imageUrl: null,
  notificationUnreadCount: 0,
}

afterEach(() => {
  window.localStorage.clear()
})

function renderWithFreshCache() {
  const queryClient = createTestQueryClient()
  function wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }
  return renderHook(useNavIdentity, { wrapper })
}

function mockIdentity(unreadNotificationCount: number) {
  vi.mocked(getNavIdentity).mockResolvedValue({
    fullName: 'alice',
    loginId: 'alice@example.com',
    profileImage: null,
    unreadNotificationCount,
  })
}

describe('useNavIdentity', () => {
  it('reports zero unread when the counter reads zero', async () => {
    mockIdentity(0)
    const { result } = renderWithFreshCache()
    await waitFor(() => expect(result.current).toBeTruthy())
    expect(result.current?.notificationUnreadCount).toBe(0)
  })

  it('passes the real count through unchanged', async () => {
    mockIdentity(7)
    const { result } = renderWithFreshCache()
    await waitFor(() => expect(result.current).toBeTruthy())
    expect(result.current?.notificationUnreadCount).toBe(7)
  })

  it('saves the fresh view for the next page load', async () => {
    mockIdentity(3)
    const { result } = renderWithFreshCache()
    await waitFor(() => expect(result.current).toBeTruthy())
    expect(readNavIdentityCache()).toEqual({
      handle: 'alice',
      imageUrl: null,
      notificationUnreadCount: 3,
    })
  })

  it('shows the cached view while the fresh read is in flight', async () => {
    writeNavIdentityCache(CACHED_VIEW)
    vi.mocked(getNavIdentity).mockReturnValue(new Promise(() => undefined))
    const { result } = renderWithFreshCache()
    await waitFor(() => expect(result.current).toEqual(CACHED_VIEW))
  })

  it('drops the cached view when the read fails, so a signed-out visitor sees no avatar', async () => {
    writeNavIdentityCache(CACHED_VIEW)
    vi.mocked(getNavIdentity).mockRejectedValue(new Error('UserUnAuthenticatedException'))
    const { result } = renderWithFreshCache()
    await waitFor(() => expect(readNavIdentityCache()).toBeNull())
    expect(result.current).toBeNull()
  })
})
