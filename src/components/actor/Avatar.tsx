import {
  AVATAR_SHAPE_CLASS,
  AVATAR_SIZE_CLASS,
  type AvatarKind,
  type AvatarSize,
} from 'const/avatar'
import { getAvatarBackgroundClass } from 'utils/avatar/getAvatarBackgroundClass'
import { getAvatarInitial } from 'utils/avatar/getAvatarInitial'
import { cn } from 'utils/styles/cn'

interface AvatarProps {
  handle?: string
  imageUrl?: string | null
  kind?: AvatarKind
  placeholder?: boolean
  size?: AvatarSize
}

export function Avatar({
  handle,
  imageUrl,
  kind = 'person',
  placeholder = false,
  size = 'md',
}: AvatarProps) {
  const dimension = AVATAR_SIZE_CLASS[size]
  const shape = AVATAR_SHAPE_CLASS[kind]
  const label = handle ? `User ${handle}` : 'Account'

  if (placeholder || !handle) {
    return (
      <span
        aria-label={label}
        className={cn(
          'border-border-strong bg-card text-muted-foreground inline-flex shrink-0 items-center justify-center border',
          shape,
          dimension,
        )}
        role="img"
      >
        <svg
          aria-hidden="true"
          className="size-[60%]"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </span>
    )
  }

  if (imageUrl) {
    return (
      <img
        alt={label}
        className={cn('border-border shrink-0 border object-cover', shape, dimension)}
        src={imageUrl}
        title={handle}
      />
    )
  }

  return (
    <span
      aria-label={label}
      className={cn(
        'border-border text-avatar-foreground inline-flex shrink-0 items-center justify-center border font-semibold',
        getAvatarBackgroundClass(handle),
        shape,
        dimension,
      )}
      role="img"
      title={handle}
    >
      {getAvatarInitial(handle)}
    </span>
  )
}
