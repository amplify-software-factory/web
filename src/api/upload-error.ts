export interface UploadErrorInfo {
  message: string
  retryable: boolean
}

const ERROR_PATTERNS: readonly {
  match: readonly string[]
  message: string
  retryable: boolean
}[] = [
  {
    match: ['no signed-in identity', 'notauthorized', 'not authorized', 'unauthenticated'],
    message: 'Your session ended, so signing in again is what gets this through',
    retryable: false,
  },
  {
    match: [
      'network request failed',
      'network error',
      'econnreset',
      'enotfound',
      'failed to fetch',
      'timeout',
    ],
    message: 'The connection dropped partway through',
    retryable: true,
  },
  {
    match: ['offline', 'no internet', 'no connection'],
    message: 'There is no connection right now',
    retryable: true,
  },
  {
    match: ['canceled', 'cancelled', 'abort'],
    message: 'That upload was stopped',
    retryable: false,
  },
  {
    match: ['no such file', 'file not found', 'could not be opened'],
    message: 'That file could no longer be read',
    retryable: false,
  },
  {
    match: ['entitytoolarge', 'too large', 'exceeds'],
    message: 'That file is larger than we can take',
    retryable: false,
  },
  {
    match: ['accessdenied', 'access denied', 'forbidden', '403'],
    message: 'We were not allowed to store that one',
    retryable: false,
  },
  {
    match: ['quota', 'insufficient storage', 'no space'],
    message: 'There is no room left to store this',
    retryable: false,
  },
  {
    match: ['slowdown', 'throttl', 'too many requests', '429', 'serviceunavailable', '503'],
    message: 'The storage service is busy',
    retryable: true,
  },
]

export function parseUploadError(error: unknown): UploadErrorInfo {
  const raw = error instanceof Error ? error.message : String(error)
  const lowered = raw.toLowerCase()

  const matched = ERROR_PATTERNS.find((pattern) =>
    pattern.match.some((fragment) => lowered.includes(fragment)),
  )

  if (matched) {
    return { message: matched.message, retryable: matched.retryable }
  }

  return { message: 'That upload did not go through', retryable: true }
}
