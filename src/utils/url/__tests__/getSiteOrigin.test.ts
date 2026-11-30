// @vitest-environment node
import { getSiteOrigin } from 'utils/url/getSiteOrigin'
import { describe, expect, it } from 'vitest'

describe('getSiteOrigin', () => {
  it('strips the trailing slash a URL adds to a bare origin', () => {
    expect(getSiteOrigin(new URL('https://example.com'))).toBe('https://example.com')
    expect(getSiteOrigin(new URL('https://example.com/'))).toBe('https://example.com')
  })

  it('keeps a base path, minus its trailing slash', () => {
    expect(getSiteOrigin(new URL('https://example.com/site/'))).toBe('https://example.com/site')
  })

  it('keeps a non-default port', () => {
    expect(getSiteOrigin(new URL('http://localhost:4321'))).toBe('http://localhost:4321')
  })

  it('throws rather than inventing an origin', () => {
    expect(() => getSiteOrigin(undefined)).toThrow(/PUBLIC_SITE_URL/)
  })
})
