// @vitest-environment node
import { parseWebsiteHost } from 'utils/url/parseWebsiteHost'
import { describe, expect, it } from 'vitest'

describe('parseWebsiteHost', () => {
  it('returns the host with or without a scheme', () => {
    expect(parseWebsiteHost('www.acme.com')).toBe('www.acme.com')
    expect(parseWebsiteHost('https://acme.com/about')).toBe('acme.com')
  })

  it('returns null for text that is not a website', () => {
    expect(parseWebsiteHost('acme')).toBeNull()
    expect(parseWebsiteHost('a b.com')).toBeNull()
    expect(parseWebsiteHost('   ')).toBeNull()
  })
})
