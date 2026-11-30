// @vitest-environment node
import { isPathActive } from 'utils/navigation/isPathActive'
import { describe, expect, it } from 'vitest'

describe('isPathActive', () => {
  it('matches a path and the pages below it', () => {
    expect(isPathActive('/team-room/inbox', ['/team-room'])).toBe(true)
    expect(isPathActive('/team-room', ['/team-room'])).toBe(true)
  })

  it('does not match a path that only shares a prefix', () => {
    expect(isPathActive('/team-roomx', ['/team-room'])).toBe(false)
    expect(isPathActive('/team-room', ['/'])).toBe(false)
  })
})
