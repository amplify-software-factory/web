export type SaveStatus = 'error' | 'idle' | 'saving'

interface SaveQueueOptions<TKey extends string, TValue> {
  onStatusChange: (status: SaveStatus) => void
  save: (key: TKey, value: TValue) => Promise<void>
}

export interface SaveQueue<TKey extends string, TValue> {
  // Saves what is pending now, then anything still failed. Resolves true when every save succeeded.
  flush: () => Promise<boolean>
  // Queues the latest value for a key. A delay coalesces typing; zero saves at once.
  schedule: (key: TKey, value: TValue, delayMs: number) => void
}

// Writes run one at a time, in the order they were queued, so a slow response never lands after a newer one. Each key
// keeps only its latest value while it waits, and a failed value stays until a later save for that key succeeds.
export function createSaveQueue<TKey extends string, TValue>({
  onStatusChange,
  save,
}: SaveQueueOptions<TKey, TValue>): SaveQueue<TKey, TValue> {
  const pending = new Map<TKey, TValue>()
  const failed = new Map<TKey, TValue>()
  const timers = new Map<TKey, ReturnType<typeof setTimeout>>()
  let chain: Promise<void> = Promise.resolve()
  let inFlight = 0

  function report() {
    if (failed.size > 0) {
      onStatusChange('error')
    } else if (inFlight > 0) {
      onStatusChange('saving')
    } else {
      onStatusChange('idle')
    }
  }

  function dispatch(key: TKey) {
    clearTimeout(timers.get(key))
    timers.delete(key)
    if (!pending.has(key)) {
      return
    }
    const value = pending.get(key) as TValue
    pending.delete(key)
    inFlight += 1
    report()
    chain = chain.then(async () => {
      try {
        await save(key, value)
        failed.delete(key)
      } catch {
        failed.set(key, value)
      } finally {
        inFlight -= 1
        report()
      }
    })
  }

  return {
    async flush() {
      for (const key of timers.keys()) {
        clearTimeout(timers.get(key))
      }
      timers.clear()
      for (const [key, value] of failed) {
        if (!pending.has(key)) {
          pending.set(key, value)
        }
      }
      for (const key of [...pending.keys()]) {
        dispatch(key)
      }
      do {
        await chain
      } while (inFlight > 0)
      return failed.size === 0
    },
    schedule(key, value, delayMs) {
      pending.set(key, value)
      clearTimeout(timers.get(key))
      if (delayMs > 0) {
        timers.set(
          key,
          setTimeout(() => dispatch(key), delayMs),
        )
        return
      }
      dispatch(key)
    },
  }
}
