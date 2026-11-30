import { STORAGE_KEY } from 'const/storage-keys'
import { z } from 'zod'

const foldedSchema = z.array(z.string())

export function readFoldedNavGroups(): string[] {
  try {
    const parsed = foldedSchema.safeParse(
      JSON.parse(localStorage.getItem(STORAGE_KEY.FOLDED_NAV_GROUPS) ?? '[]'),
    )
    return parsed.success ? parsed.data : []
  } catch {
    return []
  }
}

export function writeFoldedNavGroups(folded: string[]): void {
  localStorage.setItem(STORAGE_KEY.FOLDED_NAV_GROUPS, JSON.stringify(folded))
}
