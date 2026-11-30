// @vitest-environment node
import { parseUploadError } from 'api/upload-error'
import { describe, expect, it } from 'vitest'

describe('parseUploadError', () => {
  it('maps an auth failure to a non-retryable message', () => {
    const { message, retryable } = parseUploadError(new Error('NotAuthorizedException'))
    expect(retryable).toBe(false)
    expect(message).toMatch(/session/i)
  })

  it('maps a network failure to a retryable message', () => {
    const { retryable } = parseUploadError(new Error('Failed to fetch'))
    expect(retryable).toBe(true)
  })

  it('maps a cancellation to a non-retryable message', () => {
    const { retryable } = parseUploadError(new Error('The operation was aborted'))
    expect(retryable).toBe(false)
  })

  it('maps a too-large failure to a non-retryable message', () => {
    const { retryable } = parseUploadError(new Error('EntityTooLarge'))
    expect(retryable).toBe(false)
  })

  it('maps throttling to a retryable message', () => {
    const { retryable } = parseUploadError(new Error('SlowDown'))
    expect(retryable).toBe(true)
  })

  it('defaults an unrecognised error to retryable', () => {
    const { retryable } = parseUploadError(new Error('something entirely new'))
    expect(retryable).toBe(true)
  })

  it('handles a non-Error thrown value', () => {
    const { message } = parseUploadError('a plain string')
    expect(typeof message).toBe('string')
  })
})
