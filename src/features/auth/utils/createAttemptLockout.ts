import { readStorageItem, writeStorageItem } from 'services/browser-storage'
import { z } from 'zod'

const lockoutStateSchema = z.object({
  count: z.number(),
  lockedUntil: z.number().nullable(),
})

type LockoutState = z.infer<typeof lockoutStateSchema>

const EMPTY_STATE: LockoutState = { count: 0, lockedUntil: null }

interface LockoutStatus {
  lockedOut: boolean
  lockedUntil: number | null
}

export interface AttemptLockout {
  recordAttempt: (maxAttempts: number, lockoutMs: number) => void
  reset: () => void
  status: () => LockoutStatus
}

export function createAttemptLockout(key: string): AttemptLockout {
  function read(): LockoutState {
    const stored = readStorageItem(key)
    if (!stored.success || stored.data === null) {
      return EMPTY_STATE
    }
    const parsed = lockoutStateSchema.safeParse(stored.data)
    return parsed.success ? parsed.data : EMPTY_STATE
  }

  function write(state: LockoutState): void {
    writeStorageItem(key, state)
  }

  return {
    recordAttempt(maxAttempts: number, lockoutMs: number): void {
      const state = read()
      const count = state.count + 1

      if (count >= maxAttempts) {
        write({ count: 0, lockedUntil: Date.now() + lockoutMs })
        return
      }

      write({ count, lockedUntil: null })
    },

    reset(): void {
      write(EMPTY_STATE)
    },

    status(): LockoutStatus {
      const state = read()
      const lockedOut = state.lockedUntil !== null && state.lockedUntil > Date.now()
      return { lockedOut, lockedUntil: lockedOut ? state.lockedUntil : null }
    },
  }
}
