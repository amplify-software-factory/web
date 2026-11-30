import { logger } from 'services/logger'
import type { Result } from 'utils/errors/result'

// WARNING: the `<canvas>` re-encode is also what strips EXIF — it copies pixels, not metadata — so a phone's
// location data never reaches storage (backend §7.1).

export type ImagePurpose = 'avatar' | 'postImage'

const MAX_DIMENSION: Record<ImagePurpose, number> = {
  avatar: 512,
  postImage: 1600,
}

const WEBP_QUALITY = 0.85

export interface ConvertedImage {
  blob: Blob
  contentType: 'image/webp'
  extension: '.webp'
}

function decodeImageFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()

    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image could not be decoded'))
    }
    image.src = url
  })
}

function fitWithinMaxDimension(
  width: number,
  height: number,
  purpose: ImagePurpose,
): { height: number; width: number } {
  const limit = MAX_DIMENSION[purpose]
  const longestSide = Math.max(width, height)
  if (longestSide <= limit) {
    return { height, width }
  }

  const scale = limit / longestSide
  return { height: Math.round(height * scale), width: Math.round(width * scale) }
}

export async function convertImageToWebp(
  file: File,
  purpose: ImagePurpose = 'avatar',
): Promise<Result<ConvertedImage>> {
  try {
    const image = await decodeImageFile(file)
    const { height, width } = fitWithinMaxDimension(
      image.naturalWidth,
      image.naturalHeight,
      purpose,
    )

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height

    const context = canvas.getContext('2d')
    if (!context) {
      return { error: 'canvas 2d context unavailable', success: false }
    }
    context.drawImage(image, 0, 0, width, height)

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY)
    })

    if (!blob) {
      return { error: 'canvas could not encode webp', success: false }
    }

    return { data: { blob, contentType: 'image/webp', extension: '.webp' }, success: true }
  } catch (error) {
    logger.warn('convertImageToWebp failed; caller should fall back to the original file')
    return { error: error instanceof Error ? error.message : 'conversion failed', success: false }
  }
}
