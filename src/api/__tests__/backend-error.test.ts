// @vitest-environment node
import { BackendError, backendErrorCodeOf, throwError } from 'api/backend-error'
import { beforeEach, describe, expect, it, vi } from 'vitest'

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
})

describe('throwError', () => {
  it('does nothing for null, undefined or an empty array', () => {
    expect(() => throwError(null, 'ctx')).not.toThrow()
    expect(() => throwError(undefined, 'ctx')).not.toThrow()
    expect(() => throwError([], 'ctx')).not.toThrow()
  })

  it('throws with the context and joined messages when errors are present', () => {
    expect(() => throwError([{ message: 'boom' }, { message: 'bang' }], 'createAgent')).toThrow(
      'createAgent failed: boom; bang',
    )
  })

  it('falls back to "unknown error" for a shapeless entry', () => {
    expect(() => throwError([{}], 'ctx')).toThrow('ctx failed: unknown error')
  })

  it('reads a bare string entry directly', () => {
    expect(() => throwError(['plain'], 'ctx')).toThrow('ctx failed: plain')
  })
})

describe('throwError backend codes', () => {
  it('throws a BackendError carrying the errorType of the first error that has one', () => {
    try {
      throwError(
        [
          { message: 'catalogue text' },
          { errorType: 'USER_ALREADY_IN_ORGANIZATION', message: 'x' },
        ],
        'createOrganization',
      )
      expect.fail('throwError should throw')
    } catch (error) {
      expect(error).toBeInstanceOf(BackendError)
      expect(backendErrorCodeOf(error)).toBe('USER_ALREADY_IN_ORGANIZATION')
      expect((error as Error).message).toBe('createOrganization failed: catalogue text; x')
    }
  })
  it('has no code when no error carries an errorType, and for errors that are not backend errors', () => {
    try {
      throwError([{ message: 'boom' }], 'ctx')
    } catch (error) {
      expect(backendErrorCodeOf(error)).toBeUndefined()
    }
    expect(backendErrorCodeOf(new Error('ORGANIZATION_NAME_RESERVED'))).toBeUndefined()
    expect(backendErrorCodeOf('ORGANIZATION_NAME_RESERVED')).toBeUndefined()
  })
})
