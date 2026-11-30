import { act, renderHook } from '@testing-library/react'
import { useCountdown } from 'hooks/useCountdown'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useCountdown', () => {
  it('returns 0 when there is no active countdown', () => {
    const { result } = renderHook(() => useCountdown(null))
    expect(result.current).toBe(0)
  })

  it('returns 0 for a timestamp already in the past', () => {
    const { result } = renderHook(() => useCountdown(Date.now() - 5_000))
    expect(result.current).toBe(0)
  })

  it('reports whole seconds remaining and ticks down', () => {
    const endTime = Date.now() + 30_000
    const { result } = renderHook(() => useCountdown(endTime))
    expect(result.current).toBe(30)

    act(() => {
      vi.advanceTimersByTime(1_000)
    })
    expect(result.current).toBe(29)
  })

  it('reaches 0 once the end time passes', () => {
    const endTime = Date.now() + 2_000
    const { result } = renderHook(() => useCountdown(endTime))

    act(() => {
      vi.advanceTimersByTime(2_500)
    })
    expect(result.current).toBe(0)
  })
})
