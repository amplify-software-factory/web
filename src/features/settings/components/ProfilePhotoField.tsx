import { ConfirmDialog } from 'components/ui/ConfirmDialog'
import { AvatarUpload } from 'features/settings/components/AvatarUpload'
import { type AvatarUploadError, useAvatarUpload } from 'features/settings/hooks/useAvatarUpload'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getAssetUrl } from 'utils/assets/getAssetUrl'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

const PHOTO_ERROR_KEY: Record<AvatarUploadError, string> = {
  'convert-failed': 'settings.profile.photoConvertError',
  'remove-failed': 'settings.profile.photoRemoveError',
  'too-large': 'settings.profile.photoTooLarge',
  'upload-failed': 'settings.profile.photoUploadError',
}

interface ProfilePhotoFieldProps {
  name: string
  profileImageUri: string | null | undefined
}

// The photo row at the top of Profile & preferences. It saves on its own, apart from the form's save bar: the photo
// is uploaded and stored as soon as it is picked. The avatar has a fixed size, Remove sits on the label's line and
// the hint and an error share one two-line slot, so nothing moves while uploading, removing or showing an error.
export function ProfilePhotoField({ name, profileImageUri }: ProfilePhotoFieldProps) {
  const { t } = useTranslation()
  const upload = useAvatarUpload()
  const [confirmingRemove, setConfirmingRemove] = useState(false)
  const imageUrl = upload.previewUrl ?? getAssetUrl(profileImageUri)
  const errorKey = upload.error ? PHOTO_ERROR_KEY[upload.error] : null
  const busy = upload.uploading || upload.removing

  // Closes either way: on failure the error shows in the hint slot.
  async function handleRemove() {
    await upload.remove()
    setConfirmingRemove(false)
  }

  return (
    <div className="flex items-center gap-4">
      <AvatarUpload
        handle={name}
        imageUrl={imageUrl}
        label={t(imageUrl ? 'settings.profile.photoChange' : 'settings.profile.photoAdd')}
        onFile={(file) => void upload.handleFile(file)}
        progress={upload.uploadProgress}
        size="xl"
        uploading={upload.uploading}
      />
      <div className="flex min-w-0 flex-col gap-0.5">
        <div className="flex h-5 items-center gap-3">
          <span className="text-label font-medium">{t('settings.profile.photo')}</span>
          {imageUrl ? (
            <button
              className="focus-ring text-muted-foreground hover:text-destructive rounded-sm text-xs underline-offset-2 hover:underline disabled:opacity-60"
              disabled={busy}
              onClick={() => setConfirmingRemove(true)}
              type="button"
            >
              {t('settings.profile.photoRemove')}
            </button>
          ) : null}
        </div>
        <p
          aria-live="polite"
          className={cn(
            'line-clamp-2 min-h-8 text-xs',
            errorKey ? 'text-destructive' : 'text-muted-foreground',
          )}
          role={errorKey ? 'alert' : undefined}
        >
          {t(errorKey ?? 'settings.profile.photoHint')}
        </p>
      </div>
      <ConfirmDialog
        cancelLabel={t('common.cancel')}
        confirmLabel={t('settings.profile.photoRemove')}
        description={t('settings.profile.photoRemoveConfirmDescription')}
        destructive
        onConfirm={() => void handleRemove()}
        onOpenChange={setConfirmingRemove}
        open={confirmingRemove}
        pending={upload.removing}
        title={t('settings.profile.photoRemoveConfirmTitle')}
      />
    </div>
  )
}
