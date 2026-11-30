// @vitest-environment node
import { resolveExistingAccount, signIn } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import * as amplify from 'aws-amplify/auth'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('aws-amplify/auth', () => ({
  autoSignIn: vi.fn(),
  confirmResetPassword: vi.fn(),
  confirmSignIn: vi.fn(),
  confirmSignUp: vi.fn(),
  resendSignUpCode: vi.fn(),
  resetPassword: vi.fn(),
  signIn: vi.fn(),
  signOut: vi.fn(),
  signUp: vi.fn(),
  updatePassword: vi.fn(),
}))
vi.mock('services/nav-identity-cache', () => ({ clearNavIdentityCache: vi.fn() }))
vi.mock('services/logger', () => ({
  logger: { error: vi.fn(), info: vi.fn(), warn: vi.fn() },
}))

// The Amplify result shape is only `nextStep`, so the fixtures cast to the mocked return type.
function amplifySignIn(signInStep: string) {
  return { nextStep: { signInStep } } as never
}

function namedError(name: string): Error {
  const error = new Error(name)
  error.name = name
  return error
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('signIn', () => {
  it('reports each step the app handles', async () => {
    vi.mocked(amplify.signIn).mockResolvedValueOnce(amplifySignIn('DONE'))
    expect(await signIn('a@b.com', 'password1')).toBe('DONE')

    vi.mocked(amplify.signIn).mockResolvedValueOnce(amplifySignIn('CONFIRM_SIGN_UP'))
    expect(await signIn('a@b.com', 'password1')).toBe('CONFIRM_SIGN_UP')

    vi.mocked(amplify.signIn).mockResolvedValueOnce(
      amplifySignIn('CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'),
    )
    expect(await signIn('a@b.com', 'password1')).toBe('CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED')
  })

  it('never treats an unhandled step, such as an MFA challenge, as signed in', async () => {
    vi.mocked(amplify.signIn).mockResolvedValueOnce(amplifySignIn('CONFIRM_SIGN_IN_WITH_TOTP_CODE'))

    await expect(signIn('a@b.com', 'password1')).rejects.toMatchObject({
      code: 'UNSUPPORTED_SIGN_IN_STEP',
    })
  })

  it('maps a wrong password to INVALID_CREDENTIALS', async () => {
    vi.mocked(amplify.signIn).mockRejectedValueOnce(namedError('NotAuthorizedException'))

    const failure = await signIn('a@b.com', 'wrong').catch((error: unknown) => error)

    expect(failure).toBeInstanceOf(AuthError)
    expect(failure).toMatchObject({ code: 'INVALID_CREDENTIALS' })
  })

  it('signs out a stale session once and retries', async () => {
    vi.mocked(amplify.signIn)
      .mockRejectedValueOnce(namedError('UserAlreadyAuthenticatedException'))
      .mockResolvedValueOnce(amplifySignIn('DONE'))

    expect(await signIn('a@b.com', 'password1')).toBe('DONE')
    expect(amplify.signOut).toHaveBeenCalledTimes(1)
  })
})

describe('resolveExistingAccount', () => {
  it('sends a code for an unconfirmed account', async () => {
    vi.mocked(amplify.signIn).mockRejectedValueOnce(namedError('UserNotConfirmedException'))

    expect(await resolveExistingAccount('a@b.com', 'password1')).toBe('NEEDS_CONFIRMATION')
    expect(amplify.resendSignUpCode).toHaveBeenCalledWith({ username: 'a@b.com' })
  })

  it('does not treat an invited account waiting for a new password as signed in', async () => {
    vi.mocked(amplify.signIn).mockResolvedValueOnce(
      amplifySignIn('CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'),
    )

    expect(await resolveExistingAccount('a@b.com', 'password1')).toBe('SIGN_IN_FAILED')
  })
})
