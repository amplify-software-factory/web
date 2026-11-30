// @vitest-environment node
import { AVATAR_BACKGROUNDS } from 'const/avatar'
import { getAvatarBackgroundClass } from 'utils/avatar/getAvatarBackgroundClass'
import { describe, expect, it } from 'vitest'

describe('getAvatarBackgroundClass', () => {
  it('gives the same handle the same background every time', () => {
    expect(getAvatarBackgroundClass('maria')).toBe(getAvatarBackgroundClass('maria'))
  })

  it('takes the background from the avatar palette', () => {
    expect(AVATAR_BACKGROUNDS).toContain(getAvatarBackgroundClass('maria'))
  })
})
