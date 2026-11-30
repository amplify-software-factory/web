import { Avatar } from 'components/actor/Avatar'
import { Camera, Plus } from 'lucide-react'
import { type ChangeEvent, useRef } from 'react'

interface AvatarUploadProps {
  handle: string
  imageUrl?: string | null
  label: string
  onFile: (file: File) => void
  progress?: number | null
  size?: 'xl' | '2xl'
  uploading?: boolean
}

export function AvatarUpload({
  handle,
  imageUrl,
  label,
  onFile,
  progress,
  size = '2xl',
  uploading = false,
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const percent = Math.round((progress ?? 0) * 100)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) {
      onFile(file)
    }
  }

  return (
    <div className="relative w-fit">
      <button
        aria-label={label}
        className="group/avatar focus-ring relative cursor-pointer touch-manipulation rounded-full disabled:cursor-not-allowed"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        title={label}
        type="button"
      >
        <Avatar handle={handle} imageUrl={imageUrl} size={size} />

        {uploading ? null : (
          <span className="bg-scrim absolute inset-0 flex items-center justify-center rounded-full opacity-0 transition-opacity group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100">
            <Camera aria-hidden="true" className="text-scrim-foreground size-6" />
          </span>
        )}

        {uploading ? (
          <span
            aria-live="polite"
            className="bg-scrim text-scrim-foreground absolute inset-0 flex items-center justify-center rounded-full text-sm font-semibold tabular-nums"
            role="status"
          >
            {percent}%
          </span>
        ) : null}
      </button>

      <span
        aria-hidden="true"
        className="border-background bg-primary text-primary-foreground pointer-events-none absolute right-0 bottom-0 flex size-7 items-center justify-center rounded-full border-2"
      >
        {/* Plus adds a first photo; the camera changes an existing one. */}
        {imageUrl ? <Camera className="size-3.5" /> : <Plus className="size-4" />}
      </span>

      <input
        accept="image/*"
        className="sr-only"
        onChange={handleChange}
        ref={inputRef}
        type="file"
      />
    </div>
  )
}
