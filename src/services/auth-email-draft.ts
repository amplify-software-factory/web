import { STORAGE_KEY } from 'const/storage-keys'
import { clearStorageItem, readStorageItem, writeStorageItem } from 'services/browser-storage'

export function readAuthEmailDraft(): string | undefined {
  const stored = readStorageItem(STORAGE_KEY.AUTH_EMAIL_DRAFT)
  if (!stored.success || typeof stored.data !== 'string') {
    return undefined
  }
  return stored.data
}

export function writeAuthEmailDraft(email: string): void {
  if (email.length === 0) {
    clearStorageItem(STORAGE_KEY.AUTH_EMAIL_DRAFT)
    return
  }
  writeStorageItem(STORAGE_KEY.AUTH_EMAIL_DRAFT, email)
}
