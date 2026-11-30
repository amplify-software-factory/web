// @vitest-environment node
import { buildUniqueFileName } from 'utils/files/buildUniqueFileName'
import { describe, expect, it } from 'vitest'

describe('buildUniqueFileName', () => {
  it('starts with the category and ends with the extension', () => {
    const name = buildUniqueFileName('avatar', '.webp')
    expect(name.startsWith('avatar-')).toBe(true)
    expect(name.endsWith('.webp')).toBe(true)
  })

  it('contains no colon or dot outside the extension', () => {
    const name = buildUniqueFileName('avatar', '.webp')
    const withoutExtension = name.slice(0, -'.webp'.length)
    expect(withoutExtension.includes(':')).toBe(false)
    expect(withoutExtension.includes('.')).toBe(false)
  })

  it('produces distinct names on successive calls', () => {
    const first = buildUniqueFileName('avatar', '.webp')
    const second = buildUniqueFileName('avatar', '.webp')
    expect(first).not.toBe(second)
  })
})
