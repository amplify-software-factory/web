import { STORAGE_KEY } from 'const/storage-keys'
import { z } from 'zod'

const recentPageSchema = z.object({
  path: z.string(),
  title: z.string(),
  titleKey: z.string().optional(),
})

const recentPagesSchema = z.array(recentPageSchema)

export type RecentPage = z.infer<typeof recentPageSchema>

export function readRecentPages(): RecentPage[] {
  try {
    const parsed = recentPagesSchema.safeParse(
      JSON.parse(sessionStorage.getItem(STORAGE_KEY.RECENT_PAGES) ?? '[]'),
    )
    return parsed.success ? parsed.data : []
  } catch {
    return []
  }
}

export function writeRecentPages(pages: RecentPage[]): void {
  sessionStorage.setItem(STORAGE_KEY.RECENT_PAGES, JSON.stringify(pages))
}

export function clearRecentPages(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY.RECENT_PAGES)
  } catch {
    // Storage blocked: nothing was kept.
  }
}
