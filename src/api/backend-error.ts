import { logger } from 'services/logger'

interface ErrorLike {
  errorType?: unknown
  message?: string
}
// A backend failure. `code` is the GraphQL `errorType` of the first error that carries one, the stable value to branch on.
// Never branch on `message`: it is catalogue text and changes with copy.
export class BackendError extends Error {
  readonly code: string | undefined
  constructor(message: string, code: string | undefined) {
    super(message)
    this.name = 'BackendError'
    this.code = code
  }
}
function getMessage(error: unknown): string {
  if (typeof error === 'string') {
    return error
  }
  if (typeof error === 'object' && error !== null) {
    const { message } = error as ErrorLike
    if (typeof message === 'string' && message.length > 0) {
      return message
    }
  }
  return 'unknown error'
}
function getErrorType(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined
  }
  const { errorType } = error as ErrorLike
  return typeof errorType === 'string' && errorType.length > 0 ? errorType : undefined
}
export function throwError(errors: unknown[] | null | undefined, context: string): void {
  if (!errors || errors.length === 0) {
    return
  }
  const messages = errors.map(getMessage)
  logger.error(`${context} failed`, { count: errors.length })
  const code = errors.map(getErrorType).find((type) => type !== undefined)
  throw new BackendError(`${context} failed: ${messages.join('; ')}`, code)
}
// The backend code of an error thrown by `throwError`, or undefined for any other error.
export function backendErrorCodeOf(error: unknown): string | undefined {
  return error instanceof BackendError ? error.code : undefined
}
