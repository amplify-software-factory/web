// @vitest-environment node
import { formatRelativeTime } from 'utils/format/formatRelativeTime'
import { describe, expect, it } from 'vitest'

const now = Date.parse('2026-01-02T00:00:00Z')

describe('formatRelativeTime', () => {
  it('reads a moment ago as now', () => {
    expect(formatRelativeTime('2026-01-02T00:00:00Z', 'en', now)).toBe('now')
  })

  it('counts whole hours and days back', () => {
    expect(formatRelativeTime('2026-01-01T22:00:00Z', 'en', now)).toBe('2 hours ago')
    expect(formatRelativeTime('2025-12-30T00:00:00Z', 'en', now)).toBe('3 days ago')
  })
})
