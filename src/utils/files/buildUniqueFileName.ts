const SUFFIX_LENGTH = 6

export function buildUniqueFileName(category: string, extension: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const suffix = Math.random()
    .toString(36)
    .slice(2, 2 + SUFFIX_LENGTH)
  return `${category}-${timestamp}-${suffix}${extension}`
}
