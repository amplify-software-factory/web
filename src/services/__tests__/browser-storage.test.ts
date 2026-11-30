import { clearStorageItem, readStorageItem, writeStorageItem } from 'services/browser-storage'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('services/logger', () => ({
  logger: { warn: vi.fn() },
}))

describe('writeStorageItem', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('stores a value as JSON under the key', () => {
    expect(writeStorageItem('app.test', { on: true })).toEqual({ data: null, success: true })
    expect(window.localStorage.getItem('app.test')).toBe('{"on":true}')
  })
})

describe('readStorageItem', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('returns the parsed value that was written', () => {
    writeStorageItem('app.test', 'dark')
    expect(readStorageItem('app.test')).toEqual({ data: 'dark', success: true })
  })

  it('returns a null value when nothing is stored', () => {
    expect(readStorageItem('app.missing')).toEqual({ data: null, success: true })
  })

  it('reports an error instead of throwing when the stored text is not JSON', () => {
    window.localStorage.setItem('app.test', '{not json')
    expect(readStorageItem('app.test')).toEqual({ error: 'invalid JSON', success: false })
  })
})

describe('clearStorageItem', () => {
  afterEach(() => {
    window.localStorage.clear()
  })

  it('removes only the given key', () => {
    window.localStorage.setItem('app.a', '1')
    window.localStorage.setItem('app.b', '2')
    clearStorageItem('app.a')
    expect(window.localStorage.getItem('app.a')).toBeNull()
    expect(window.localStorage.getItem('app.b')).toBe('2')
  })
})

describe('when localStorage is unavailable', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('refuses to read and write without throwing', () => {
    vi.spyOn(window, 'localStorage', 'get').mockReturnValue(undefined as unknown as Storage)
    expect(readStorageItem('app.test')).toEqual({
      error: 'localStorage unavailable',
      success: false,
    })
    expect(writeStorageItem('app.test', 1)).toEqual({
      error: 'localStorage unavailable',
      success: false,
    })
  })
})
