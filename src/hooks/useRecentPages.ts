import { useEffect, useState } from 'react'
import { type RecentPage, readRecentPages, writeRecentPages } from 'services/recent-pages'

const MAX_RECENT_PAGES = 12

// The pages visited in this tab, newest first. The header island mounts on every navigation, so it records the current page.
export function useRecentPages({ path, title, titleKey }: RecentPage): RecentPage[] {
  const [recentPages, setRecentPages] = useState<RecentPage[]>([])

  useEffect(() => {
    const others = readRecentPages().filter((page) => page.path !== path)
    const nextPages = [{ path, title, titleKey }, ...others].slice(0, MAX_RECENT_PAGES)
    writeRecentPages(nextPages)
    setRecentPages(nextPages)
  }, [path, title, titleKey])

  return recentPages
}
