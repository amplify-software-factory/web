import { AVATAR_BACKGROUNDS } from 'const/avatar'

function getAvatarIndex(handle: string): number {
  let hash = 0
  for (let i = 0; i < handle.length; i += 1) {
    hash = (hash * 31 + handle.charCodeAt(i)) % 360
  }
  return hash % AVATAR_BACKGROUNDS.length
}

export function getAvatarBackgroundClass(handle: string): string {
  return AVATAR_BACKGROUNDS[getAvatarIndex(handle)]
}
