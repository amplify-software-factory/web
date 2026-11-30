import { logger } from 'services/logger'

export type AuthErrorCode =
  | 'ACCOUNT_DISABLED'
  | 'ALREADY_CONFIRMED'
  | 'CODE_MISMATCH'
  | 'DUPLICATE_EMAIL'
  | 'EXPIRED_CODE'
  | 'INCORRECT_CURRENT_PASSWORD'
  | 'INVALID_CREDENTIALS'
  | 'INVALID_INPUT'
  | 'INVALID_PASSWORD'
  | 'NETWORK'
  | 'TOO_MANY_ATTEMPTS'
  | 'UNCONFIRMED_ACCOUNT'
  | 'UNKNOWN'
  | 'UNSUPPORTED_SIGN_IN_STEP'

export type AuthOperation =
  | 'confirmPasswordReset'
  | 'confirmSignIn'
  | 'confirmSignUp'
  | 'requestPasswordReset'
  | 'resendSignUpCode'
  | 'signIn'
  | 'signUp'
  | 'updatePassword'

// The message is the code, for logs and tests. UI copy is keyed by `code` at the screen, never shown raw.
export class AuthError extends Error {
  readonly code: AuthErrorCode

  constructor(code: AuthErrorCode, options?: { cause?: unknown }) {
    super(code, options)
    this.name = 'AuthError'
    this.code = code
  }
}

// Cognito exception name to code, per operation. A name missing from a row is an unmapped error.
// WARNING: `requestPasswordReset` and `resendSignUpCode` have no "no such account" entry. They must not
// reveal whether an email has an account.
const CODES_BY_OPERATION: Record<AuthOperation, Partial<Record<string, AuthErrorCode>>> = {
  confirmPasswordReset: {
    CodeMismatchException: 'CODE_MISMATCH',
    ExpiredCodeException: 'EXPIRED_CODE',
    InvalidPasswordException: 'INVALID_PASSWORD',
  },
  confirmSignIn: {
    InvalidPasswordException: 'INVALID_PASSWORD',
  },
  confirmSignUp: {
    AliasExistsException: 'ALREADY_CONFIRMED',
    CodeMismatchException: 'CODE_MISMATCH',
    ExpiredCodeException: 'EXPIRED_CODE',
  },
  requestPasswordReset: {
    InvalidParameterException: 'INVALID_INPUT',
  },
  resendSignUpCode: {
    InvalidParameterException: 'INVALID_INPUT',
  },
  signIn: {
    NotAuthorizedException: 'INVALID_CREDENTIALS',
    UserNotConfirmedException: 'UNCONFIRMED_ACCOUNT',
    UserNotFoundException: 'INVALID_CREDENTIALS',
  },
  signUp: {
    InvalidParameterException: 'INVALID_INPUT',
    InvalidPasswordException: 'INVALID_PASSWORD',
    UsernameExistsException: 'DUPLICATE_EMAIL',
  },
  updatePassword: {
    InvalidPasswordException: 'INVALID_PASSWORD',
    NotAuthorizedException: 'INCORRECT_CURRENT_PASSWORD',
  },
}

interface ErrorParts {
  message: string
  name: string
}

function readErrorParts(error: unknown): ErrorParts {
  if (!error || typeof error !== 'object') {
    return { message: '', name: '' }
  }
  const { message, name } = error as { message?: unknown; name?: unknown }
  return {
    message: typeof message === 'string' ? message : '',
    name: typeof name === 'string' ? name : '',
  }
}

function codeFor(
  { message, name }: ErrorParts,
  operation: AuthOperation,
): AuthErrorCode | undefined {
  if (name === 'TooManyRequestsException' || name === 'LimitExceededException') {
    return 'TOO_MANY_ATTEMPTS'
  }
  // Cognito's lockout after repeated wrong passwords: the same exception as a wrong password, told apart by message.
  if (name === 'NotAuthorizedException' && message === 'Password attempts exceeded') {
    return 'TOO_MANY_ATTEMPTS'
  }
  // A suspended or removed member's account is disabled; told apart from a wrong password by message.
  if (name === 'NotAuthorizedException' && message === 'User is disabled.') {
    return 'ACCOUNT_DISABLED'
  }
  if (name === 'NetworkError' || message.toLowerCase().includes('network')) {
    return 'NETWORK'
  }
  const table = CODES_BY_OPERATION[operation]
  return Object.hasOwn(table, name) ? table[name] : undefined
}

// Turns anything an Amplify call threw into an AuthError with a stable code. An unmapped error becomes
// `UNKNOWN` and is logged by its exception name only.
export function toAuthError(error: unknown, operation: AuthOperation): AuthError {
  if (error instanceof AuthError) {
    return error
  }

  const parts = readErrorParts(error)
  const code = codeFor(parts, operation)
  if (!code) {
    logger.error('auth operation failed with an unmapped error', {
      errorName: parts.name,
      operation,
    })
  }

  return new AuthError(code ?? 'UNKNOWN', { cause: error })
}

export function authErrorCodeOf(error: unknown): AuthErrorCode {
  return error instanceof AuthError ? error.code : 'UNKNOWN'
}
