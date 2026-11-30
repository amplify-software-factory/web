// @vitest-environment node
import { cn } from 'utils/styles/cn'
import { describe, expect, it } from 'vitest'

describe('cn', () => {
  it('joins truthy class names', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('drops falsy values', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b')
  })

  it('resolves conflicting Tailwind utilities, last one wins', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })
})
