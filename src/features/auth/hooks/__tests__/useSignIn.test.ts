import { QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { completeNewPassword, resendSignUpCode, signIn } from 'api/auth-api'
import { useSignIn } from 'features/auth/hooks/useSignIn'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { queryClient } from 'providers/query-client-config'
import { createElement, type ReactNode } from 'react'
import { goToAfterSignIn } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  completeNewPassword: vi.fn(),
  resendSignUpCode: vi.fn(),
  signIn: vi.fn(),
}))
vi.mock('features/auth/utils/completeSignIn', () => ({ completeSignIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToAfterSignIn: vi.fn(),
}))

const credentials = { email: 'a@b.com', password: 'password1' }

function wrapper({ children }: { children: ReactNode }) {
  return createElement(QueryClientProvider, { client: queryClient }, children)
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useSignIn follow-up steps', () => {
  it('asks for a new password when Cognito requires one, then finishes sign-in', async () => {
    vi.mocked(signIn).mockResolvedValue('CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED')
    vi.mocked(completeNewPassword).mockResolvedValue()
    vi.mocked(completeSignIn).mockResolvedValue('user-id')
    const { result } = renderHook(() => useSignIn(), { wrapper })

    act(() => result.current.submit(credentials))
    await waitFor(() =>
      expect(result.current.awaiting?.step).toBe('CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'),
    )
    expect(result.current.awaiting?.email).toBe('a@b.com')
    expect(goToAfterSignIn).not.toHaveBeenCalled()

    act(() => result.current.submitNewPassword('new-password-1'))
    await waitFor(() => expect(goToAfterSignIn).toHaveBeenCalled())
    expect(completeNewPassword).toHaveBeenCalledWith('new-password-1')
  })

  it('sends a code and waits on the confirm-sign-up step for an unconfirmed account', async () => {
    vi.mocked(signIn).mockResolvedValue('CONFIRM_SIGN_UP')
    vi.mocked(resendSignUpCode).mockResolvedValue()
    const { result } = renderHook(() => useSignIn(), { wrapper })

    act(() => result.current.submit(credentials))
    await waitFor(() => expect(result.current.awaiting?.step).toBe('CONFIRM_SIGN_UP'))

    expect(resendSignUpCode).toHaveBeenCalledWith('a@b.com')
    expect(goToAfterSignIn).not.toHaveBeenCalled()
  })
})
