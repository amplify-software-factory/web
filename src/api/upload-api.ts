import { parseUploadError } from 'api/upload-error'
import { uploadData } from 'aws-amplify/storage'
import { logger } from 'services/logger'
import { buildUniqueFileName } from 'utils/files/buildUniqueFileName'

// WARNING: this does not strip metadata — `services/image-to-webp.ts`'s re-encode is what drops EXIF. Never
// hand it a raw picked image `File`.

type StorageZone = 'profiles'

const IMMUTABLE_CACHE_CONTROL = 'public, max-age=31536000, immutable'

const MAX_ATTEMPTS = 3

const RETRY_DELAYS_MS = [0, 1_000, 4_000]

const ATTEMPT_TIMEOUT_MS = 15_000

interface UploadFileOptions {
  contentType: string
  data: Blob
  extension: string
  onProgress?: (progress: number) => void
  zone: StorageZone
}

export async function uploadFile(options: UploadFileOptions): Promise<string> {
  const { contentType, data, extension, onProgress, zone } = options

  const fileName = buildUniqueFileName(zone, extension)
  let lastError: unknown = new Error('upload did not run')
  const taskRef: UploadTaskRef = { current: null }

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      if (RETRY_DELAYS_MS[attempt]) {
        await sleep(RETRY_DELAYS_MS[attempt])
      }

      return await withTimeout(
        sendOnce({ contentType, data, fileName, onProgress, task: taskRef, zone }),
        ATTEMPT_TIMEOUT_MS,
        taskRef,
      )
    } catch (error) {
      lastError = error
      const { retryable } = parseUploadError(error)
      logger.warn('uploadFile attempt failed', { attempt: attempt + 1, retryable })

      if (!retryable) {
        break
      }
    }
  }

  logger.error('uploadFile failed', { message: parseUploadError(lastError).message })
  throw lastError instanceof Error ? lastError : new Error(String(lastError))
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

interface CancelableTask {
  pause: () => void
}

interface UploadTaskRef {
  current: CancelableTask | null
}

async function withTimeout<T>(work: Promise<T>, ms: number, taskRef: UploadTaskRef): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined

  const timeout = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => {
      taskRef.current?.pause()
      reject(new Error('upload timeout: the transfer stalled without completing'))
    }, ms)
  })

  try {
    return await Promise.race([work, timeout])
  } finally {
    clearTimeout(timer)
  }
}

interface SendOnceOptions {
  contentType: string
  data: Blob
  fileName: string
  onProgress?: (progress: number) => void
  task: UploadTaskRef
  zone: StorageZone
}

async function sendOnce(options: SendOnceOptions): Promise<string> {
  const { contentType, data, fileName, onProgress, task: taskRef, zone } = options

  const task = uploadData({
    data,
    options: {
      cacheControl: IMMUTABLE_CACHE_CONTROL,
      contentType,
      onProgress: ({ totalBytes, transferredBytes }) => {
        if (!totalBytes) {
          return
        }
        onProgress?.(transferredBytes / totalBytes)
      },
    },
    path: ({ identityId }) => {
      if (!identityId) {
        throw new Error('uploadFile failed: no signed-in identity to scope the path to')
      }
      return `${zone}/${identityId}/${fileName}`
    },
  })

  taskRef.current = task
  try {
    const { path } = await task.result
    return path
  } finally {
    if (taskRef.current === task) {
      taskRef.current = null
    }
  }
}
