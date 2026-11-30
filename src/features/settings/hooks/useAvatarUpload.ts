import { useQueryClient } from '@tanstack/react-query'
import { uploadFile } from 'api/upload-api'
import { updateProfile } from 'api/user-api'
import { QUERY_KEY, QUERY_KEY_ROOT } from 'const/query-keys'
import { useState } from 'react'
import { convertImageToWebp } from 'services/image-to-webp'
import { logger } from 'services/logger'

// Larger files are refused before conversion: decoding them is slow and memory-heavy on phones.
const MAX_INPUT_BYTES = 10 * 1024 * 1024
export type AvatarUploadError = 'convert-failed' | 'remove-failed' | 'too-large' | 'upload-failed'

export interface AvatarUploadState {
  error: AvatarUploadError | null
  handleFile: (file: File) => Promise<void>
  previewUrl: string | null
  remove: () => Promise<boolean>
  removing: boolean
  uploading: boolean
  uploadProgress: number | null
}

export function useAvatarUpload(): AvatarUploadState {
  const [error, setError] = useState<AvatarUploadError | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)
  const [uploading, setUploading] = useState(false)
  const [removing, setRemoving] = useState(false)
  const queryClient = useQueryClient()

  // Every read of the user (header, settings account card, profile) and the members list show the photo.
  async function refreshPhotoReaders(): Promise<void> {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: QUERY_KEY_ROOT.USER }),
      queryClient.invalidateQueries({ queryKey: QUERY_KEY.SETTINGS_MEMBERS }),
    ])
  }

  async function handleFile(file: File): Promise<void> {
    setError(null)
    setUploadProgress(null)
    if (file.size > MAX_INPUT_BYTES) {
      setError('too-large')
      return
    }
    setUploading(true)

    const converted = await convertImageToWebp(file)
    if (!converted.success) {
      logger.warn('useAvatarUpload: conversion failed')
      setError('convert-failed')
      setUploading(false)
      return
    }

    const localUrl = URL.createObjectURL(converted.data.blob)
    setPreviewUrl(localUrl)

    try {
      const key = await uploadFile({
        contentType: converted.data.contentType,
        data: converted.data.blob,
        extension: converted.data.extension,
        onProgress: setUploadProgress,
        zone: 'profiles',
      })
      setUploadProgress(1)
      await updateProfile({
        profileImageKey: key,
        profileImageSizeBytes: converted.data.blob.size,
      })
      await refreshPhotoReaders()
    } catch {
      logger.error('useAvatarUpload: upload failed')
      setError('upload-failed')
      URL.revokeObjectURL(localUrl)
      setPreviewUrl(null)
    } finally {
      setUploading(false)
      setUploadProgress(null)
    }
  }

  // Resolves true once the photo is gone, so the caller can close its confirmation.
  async function remove(): Promise<boolean> {
    setError(null)
    setRemoving(true)
    try {
      await updateProfile({ clearProfileImage: true })
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
      setPreviewUrl(null)
      await refreshPhotoReaders()
      return true
    } catch {
      logger.error('useAvatarUpload: remove failed')
      setError('remove-failed')
      return false
    } finally {
      setRemoving(false)
    }
  }

  return { error, handleFile, previewUrl, remove, removing, uploading, uploadProgress }
}
