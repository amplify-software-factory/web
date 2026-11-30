// WARNING: every class name below is written out in full on purpose. Tailwind only emits a utility it can see
// in source, and the index is chosen at runtime, so `bg-avatar-${i}` would emit nothing. (The colour was once
// an inline `style`, which the hash-based CSP silently stripped — hence classes.) For the same reason the
// background array is NOT generated from a range: keep it literal.
export const AVATAR_BACKGROUNDS = [
  'bg-avatar-1',
  'bg-avatar-2',
  'bg-avatar-3',
  'bg-avatar-4',
  'bg-avatar-5',
  'bg-avatar-6',
  'bg-avatar-7',
  'bg-avatar-8',
  'bg-avatar-9',
  'bg-avatar-10',
  'bg-avatar-11',
  'bg-avatar-12',
]

// A person is a circle; an AI agent is a rounded square, so the two read apart in a mixed row.
export type AvatarKind = 'person' | 'agent'
export const AVATAR_SHAPE_CLASS: Record<AvatarKind, string> = {
  agent: 'rounded-md',
  person: 'rounded-full',
}

export type AvatarSize = 'xs' | 'sm' | 'md' | 'ml' | 'lg' | 'xl' | '2xl'

export const AVATAR_SIZE_CLASS: Record<AvatarSize, string> = {
  '2xl': 'size-24 text-2xl',
  lg: 'size-12 text-base',
  md: 'size-9 text-sm',
  ml: 'size-10 text-sm',
  sm: 'size-7 text-xs',
  xl: 'size-16 text-xl',
  xs: 'size-6 text-badge',
}
