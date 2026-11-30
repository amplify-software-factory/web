// @vitest-environment node
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { describe, expect, it } from 'vitest'

describe('getFieldErrorKey', () => {
  it('returns undefined when the field has no error', () => {
    expect(getFieldErrorKey(undefined)).toBeUndefined()
  })

  it('returns the message key of the error', () => {
    expect(getFieldErrorKey({ message: 'auth.emailInvalid', type: 'pattern' })).toBe(
      'auth.emailInvalid',
    )
  })

  it('returns the generic invalid-field key when the error has no message', () => {
    expect(getFieldErrorKey({ message: '', type: 'required' })).toBe('common.fieldInvalid')
  })
})
