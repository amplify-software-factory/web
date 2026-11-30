import { QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { resolveExistingAccount, signUp } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { useSignUp } from 'features/auth/hooks/useSignUp'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { queryClient } from 'providers/query-client-config'
import { createElement, type ReactNode } from 'react'
import { goToAfterSignIn } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  resolveExistingAccount: vi.fn(),
  signUp: vi.fn(),
}))
vi.mock('features/auth/utils/completeSignIn', () => ({ completeSignIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToAfterSignIn: vi.fn(),
}))

const credentials = { email: 'a@b.com', password: 'password1', terms: true }

function wrapper({ children }: { children: ReactNode }) {
  return createElement(QueryClientProvider, { client: queryClient }, children)
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useSignUp', () => {
  it('moves a new account to the confirmation step', async () => {
    vi.mocked(signUp).mockResolvedValue()
    const { result } = renderHook(() => useSignUp(), { wrapper })

    act(() => result.current.submit(credentials))

    await waitFor(() => expect(result.current.pendingEmail).toBe('a@b.com'))
    expect(resolveExistingAccount).not.toHaveBeenCalled()
  })

  it('signs in an existing account when the password matches', async () => {
    vi.mocked(signUp).mockRejectedValue(new AuthError('DUPLICATE_EMAIL'))
    vi.mocked(resolveExistingAccount).mockResolvedValue('SIGNED_IN')
    vi.mocked(completeSignIn).mockResolvedValue('user-id')
    const { result } = renderHook(() => useSignUp(), { wrapper })

    act(() => result.current.submit(credentials))

    await waitFor(() => expect(goToAfterSignIn).toHaveBeenCalled())
    expect(completeSignIn).toHaveBeenCalled()
    expect(result.current.pendingEmail).toBeNull()
  })

  it('moves an existing unconfirmed account to the confirmation step', async () => {
    vi.mocked(signUp).mockRejectedValue(new AuthError('DUPLICATE_EMAIL'))
    vi.mocked(resolveExistingAccount).mockResolvedValue('NEEDS_CONFIRMATION')
    const { result } = renderHook(() => useSignUp(), { wrapper })

    act(() => result.current.submit(credentials))

    await waitFor(() => expect(result.current.pendingEmail).toBe('a@b.com'))
    expect(goToAfterSignIn).not.toHaveBeenCalled()
  })

  it('reports a duplicate email when the password does not match the existing account', async () => {
    vi.mocked(signUp).mockRejectedValue(new AuthError('DUPLICATE_EMAIL'))
    vi.mocked(resolveExistingAccount).mockResolvedValue('SIGN_IN_FAILED')
    const { result } = renderHook(() => useSignUp(), { wrapper })

    act(() => result.current.submit(credentials))

    await waitFor(() => expect(result.current.errorKey).toBe('auth.errors.duplicateEmail'))
    expect(result.current.pendingEmail).toBeNull()
    expect(goToAfterSignIn).not.toHaveBeenCalled()
  })
})
