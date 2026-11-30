// @vitest-environment node
import { AuthError, authErrorCodeOf, toAuthError } from 'api/auth-error'
import { logger } from 'services/logger'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('services/logger', () => ({
  logger: { error: vi.fn(), info: vi.fn(), warn: vi.fn() },
}))

function namedError(name: string): Error {
  const error = new Error('service text the screen must never show')
  error.name = name
  return error
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('toAuthError', () => {
  it('maps the same exception name to a code per operation', () => {
    expect(toAuthError(namedError('NotAuthorizedException'), 'signIn').code).toBe(
      'INVALID_CREDENTIALS',
    )
    expect(toAuthError(namedError('NotAuthorizedException'), 'updatePassword').code).toBe(
      'INCORRECT_CURRENT_PASSWORD',
    )
  })

  it('tells a disabled account apart from a wrong password on sign-in', () => {
    const disabled = Object.assign(new Error('User is disabled.'), {
      name: 'NotAuthorizedException',
    })
    expect(toAuthError(disabled, 'signIn').code).toBe('ACCOUNT_DISABLED')
  })

  it('maps a duplicate email on sign-up and an unconfirmed account on sign-in', () => {
    expect(toAuthError(namedError('UsernameExistsException'), 'signUp').code).toBe(
      'DUPLICATE_EMAIL',
    )
    expect(toAuthError(namedError('UserNotConfirmedException'), 'signIn').code).toBe(
      'UNCONFIRMED_ACCOUNT',
    )
  })

  it('maps throttling and network failures regardless of operation', () => {
    expect(toAuthError(namedError('TooManyRequestsException'), 'confirmSignUp').code).toBe(
      'TOO_MANY_ATTEMPTS',
    )
    expect(toAuthError(namedError('NetworkError'), 'signUp').code).toBe('NETWORK')
    expect(toAuthError(new Error('A network glitch'), 'signIn').code).toBe('NETWORK')
  })

  it('has no account-existence code for password reset', () => {
    expect(toAuthError(namedError('UserNotFoundException'), 'requestPasswordReset').code).toBe(
      'UNKNOWN',
    )
  })

  it('treats an inherited property name as unmapped', () => {
    expect(toAuthError(namedError('constructor'), 'signIn').code).toBe('UNKNOWN')
  })

  it('logs only the exception name for an unmapped error', () => {
    toAuthError(namedError('SomethingNewException'), 'confirmSignUp')

    expect(logger.error).toHaveBeenCalledWith('auth operation failed with an unmapped error', {
      errorName: 'SomethingNewException',
      operation: 'confirmSignUp',
    })
  })

  it('returns an AuthError it was given unchanged', () => {
    const error = new AuthError('EXPIRED_CODE')

    expect(toAuthError(error, 'signIn')).toBe(error)
  })
})

describe('authErrorCodeOf', () => {
  it('reads the code of an AuthError and falls back to UNKNOWN for anything else', () => {
    expect(authErrorCodeOf(new AuthError('CODE_MISMATCH'))).toBe('CODE_MISMATCH')
    expect(authErrorCodeOf(new Error('plain'))).toBe('UNKNOWN')
    expect(authErrorCodeOf(null)).toBe('UNKNOWN')
  })
})
