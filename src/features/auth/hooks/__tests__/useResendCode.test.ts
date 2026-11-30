import { QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook } from '@testing-library/react'
import { useResendCode } from 'features/auth/hooks/useResendCode'
import { createAttemptLockout } from 'features/auth/utils/createAttemptLockout'
import { queryClient } from 'providers/query-client-config'
import { createElement, type ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const LOCKOUT_KEY = 'auth-lockout-test-resend'

function wrapper({ children }: { children: ReactNode }) {
  return createElement(QueryClientProvider, { client: queryClient }, children)
}

beforeEach(() => {
  vi.useFakeTimers()
  queryClient.clear()
  localStorage.clear()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useResendCode', () => {
  it('starts a 60-second cooldown after a resend and clears it when the time passes', async () => {
    const send = vi.fn().mockResolvedValue(undefined)
    const { result } = renderHook(() => useResendCode({ lockoutKey: LOCKOUT_KEY, send }), {
      wrapper,
    })

    await act(async () => {
      result.current.resend()
    })
    expect(send).toHaveBeenCalledTimes(1)
    expect(result.current.secondsLeft).toBe(60)

    act(() => {
      vi.advanceTimersByTime(60_000)
    })
    expect(result.current.secondsLeft).toBe(0)
  })

  it('starts a lockout on the fifth resend, not before', async () => {
    const send = vi.fn().mockResolvedValue(undefined)
    const { result } = renderHook(() => useResendCode({ lockoutKey: LOCKOUT_KEY, send }), {
      wrapper,
    })

    for (let sent = 1; sent <= 4; sent += 1) {
      await act(async () => {
        result.current.resend()
      })
    }
    expect(createAttemptLockout(LOCKOUT_KEY).status().lockedOut).toBe(false)

    await act(async () => {
      result.current.resend()
    })
    expect(send).toHaveBeenCalledTimes(5)
    expect(createAttemptLockout(LOCKOUT_KEY).status().lockedOut).toBe(true)
  })

  it('exposes a failed send as its error and does not start a cooldown', async () => {
    const failure = new Error('network')
    const send = vi.fn().mockRejectedValue(failure)
    const { result } = renderHook(() => useResendCode({ lockoutKey: LOCKOUT_KEY, send }), {
      wrapper,
    })

    await act(async () => {
      result.current.resend()
      // TanStack batches error notifications on a timer, which fake timers hold back until flushed.
      await vi.runOnlyPendingTimersAsync()
    })

    expect(result.current.error).toBe(failure)
    expect(result.current.secondsLeft).toBe(0)
  })
})
