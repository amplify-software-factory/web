// @vitest-environment node
import { parseNextPath } from 'utils/navigation/parseNextPath'
import { describe, expect, it } from 'vitest'

describe('parseNextPath', () => {
  it('returns a root-relative path', () => {
    expect(parseNextPath('?next=%2Fsettings%2Forganization')).toBe('/settings/organization')
  })

  it('returns null when there is no next', () => {
    expect(parseNextPath('')).toBeNull()
  })

  it('refuses anything that could leave the site', () => {
    for (const next of ['https://evil.example', '//evil.example', 'settings']) {
      expect(parseNextPath(`?next=${encodeURIComponent(next)}`)).toBeNull()
    }
  })
})
