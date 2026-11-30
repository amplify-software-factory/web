// @vitest-environment node
import { getAvatarInitial } from 'utils/avatar/getAvatarInitial'
import { describe, expect, it } from 'vitest'

describe('getAvatarInitial', () => {
  it('returns the first letter of the handle in upper case', () => {
    expect(getAvatarInitial('maria')).toBe('M')
  })
})
