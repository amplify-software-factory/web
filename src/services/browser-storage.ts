import { logger } from 'services/logger'
import type { Result } from 'utils/errors/result'

function hasLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readStorageItem(key: string): Result<unknown> {
  if (!hasLocalStorage()) {
    return { error: 'localStorage unavailable', success: false }
  }

  const raw = window.localStorage.getItem(key)
  if (raw === null) {
    return { data: null, success: true }
  }

  try {
    return { data: JSON.parse(raw), success: true }
  } catch {
    logger.warn('readStorageItem could not parse stored value', { key })
    return { error: 'invalid JSON', success: false }
  }
}

export function writeStorageItem(key: string, value: unknown): Result<null> {
  if (!hasLocalStorage()) {
    return { error: 'localStorage unavailable', success: false }
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return { data: null, success: true }
  } catch {
    logger.warn('writeStorageItem could not write value', { key })
    return { error: 'write failed', success: false }
  }
}

export function clearStorageItem(key: string): void {
  if (!hasLocalStorage()) {
    return
  }
  window.localStorage.removeItem(key)
}
