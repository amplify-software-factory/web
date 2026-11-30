// @vitest-environment node
import { getAssetUrl } from 'utils/assets/getAssetUrl'
import { describe, expect, it, vi } from 'vitest'

vi.mock('config/assets-config', () => ({
  assetsConfig: {
    cdnBaseUrl: 'https://cdn.example.test',
    cdnServedZones: ['profiles'],
  },
}))

describe('getAssetUrl', () => {
  it('returns null when there is no path', () => {
    expect(getAssetUrl(null)).toBeNull()
    expect(getAssetUrl('')).toBeNull()
  })

  it('returns an absolute URL unchanged', () => {
    expect(getAssetUrl('https://other.example.test/a.png')).toBe('https://other.example.test/a.png')
  })

  it('builds a CDN URL for a path in a served zone and encodes each segment', () => {
    expect(getAssetUrl('profiles/user one/a b.webp')).toBe(
      'https://cdn.example.test/profiles/user%20one/a%20b.webp',
    )
  })

  it('returns null for a zone the CDN does not serve', () => {
    expect(getAssetUrl('private/a.webp')).toBeNull()
  })
})
