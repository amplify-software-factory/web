import { STORAGE_KEY } from 'const/storage-keys'
import { clearStorageItem, readStorageItem, writeStorageItem } from 'services/browser-storage'
import { z } from 'zod'

const navIdentityViewSchema = z.object({
  // An i18n key for the line under the name in the header; absent when the product shows none.
  detailKey: z.string().nullish(),
  handle: z.string(),
  imageUrl: z.string().nullable(),
  notificationUnreadCount: z.number().int().nonnegative(),
})

export type NavIdentityView = z.infer<typeof navIdentityViewSchema>

export function readNavIdentityCache(): NavIdentityView | null {
  const stored = readStorageItem(STORAGE_KEY.NAV_IDENTITY)
  if (!stored.success) {
    return null
  }

  const parsed = navIdentityViewSchema.safeParse(stored.data)
  return parsed.success ? parsed.data : null
}

export function writeNavIdentityCache(view: NavIdentityView): void {
  writeStorageItem(STORAGE_KEY.NAV_IDENTITY, view)
}

export function clearNavIdentityCache(): void {
  clearStorageItem(STORAGE_KEY.NAV_IDENTITY)
}
