import { createAttemptLockout } from 'features/auth/utils/createAttemptLockout'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('createAttemptLockout', () => {
  it('is not locked out with no recorded attempts', () => {
    const lockout = createAttemptLockout('test-a')
    expect(lockout.status().lockedOut).toBe(false)
    expect(lockout.status().lockedUntil).toBeNull()
  })

  it('does not lock out before the cap is reached', () => {
    const lockout = createAttemptLockout('test-b')
    lockout.recordAttempt(3, 30_000)
    lockout.recordAttempt(3, 30_000)
    expect(lockout.status().lockedOut).toBe(false)
  })

  it('locks out once the cap is reached', () => {
    const lockout = createAttemptLockout('test-c')
    lockout.recordAttempt(3, 30_000)
    lockout.recordAttempt(3, 30_000)
    lockout.recordAttempt(3, 30_000)
    const status = lockout.status()
    expect(status.lockedOut).toBe(true)
    expect(status.lockedUntil).not.toBeNull()
  })

  it('lifts the lockout once its time has passed', () => {
    vi.useFakeTimers()
    const lockout = createAttemptLockout('test-d')
    lockout.recordAttempt(1, 1_000)
    expect(lockout.status().lockedOut).toBe(true)

    vi.advanceTimersByTime(1_001)
    expect(lockout.status().lockedOut).toBe(false)
  })

  it('reset clears the counter so the next attempt starts fresh', () => {
    const lockout = createAttemptLockout('test-e')
    lockout.recordAttempt(2, 30_000)
    lockout.reset()
    lockout.recordAttempt(2, 30_000)
    expect(lockout.status().lockedOut).toBe(false)
  })

  it('keeps separate counters under separate keys', () => {
    const a = createAttemptLockout('test-f-a')
    const b = createAttemptLockout('test-f-b')
    a.recordAttempt(1, 30_000)
    expect(a.status().lockedOut).toBe(true)
    expect(b.status().lockedOut).toBe(false)
  })

  it('treats a corrupt stored value as an empty counter', () => {
    window.localStorage.setItem('test-g', 'not json at all')
    const lockout = createAttemptLockout('test-g')
    expect(lockout.status().lockedOut).toBe(false)
  })
})
