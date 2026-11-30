// @vitest-environment node
import { createSaveQueue, type SaveStatus } from 'utils/async/createSaveQueue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('createSaveQueue', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })
  it('coalesces a debounced value into one save with the latest value', async () => {
    const save = vi.fn(async (_key: string, _value: string) => undefined)
    const queue = createSaveQueue({ onStatusChange: () => undefined, save })
    queue.schedule('COMPANY', 'a', 500)
    queue.schedule('COMPANY', 'ab', 500)
    vi.advanceTimersByTime(499)
    expect(save).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    await queue.flush()
    expect(save).toHaveBeenCalledTimes(1)
    expect(save).toHaveBeenCalledWith('COMPANY', 'ab')
  })
  it('runs saves one at a time, in the order queued', async () => {
    const order: string[] = []
    const save = vi.fn(async (key: string, value: string) => {
      order.push(`start ${key}:${value}`)
      await Promise.resolve()
      order.push(`end ${key}:${value}`)
    })
    const queue = createSaveQueue({ onStatusChange: () => undefined, save })
    queue.schedule('COMPANY', '1', 0)
    queue.schedule('MARKETS_AND_GOALS', '2', 0)
    await queue.flush()
    expect(order).toEqual([
      'start COMPANY:1',
      'end COMPANY:1',
      'start MARKETS_AND_GOALS:2',
      'end MARKETS_AND_GOALS:2',
    ])
  })
  it('reports an error, keeps the failed value, and retries it on the next flush', async () => {
    const statuses: SaveStatus[] = []
    let fail = true
    const save = vi.fn(async (_key: string, _value: string) => {
      if (fail) {
        throw new Error('network')
      }
    })
    const queue = createSaveQueue({ onStatusChange: (status) => statuses.push(status), save })
    queue.schedule('COMPANY', 'typed', 0)
    expect(await queue.flush()).toBe(false)
    expect(statuses.at(-1)).toBe('error')
    fail = false
    expect(await queue.flush()).toBe(true)
    expect(save).toHaveBeenLastCalledWith('COMPANY', 'typed')
    expect(statuses.at(-1)).toBe('idle')
  })
})
