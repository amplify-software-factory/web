import { Avatar } from 'components/actor/Avatar'
import type { AvatarSize } from 'const/avatar'
import { useNavIdentity } from 'hooks/useNavIdentity'
import { Providers } from 'providers/Providers'

interface NavAvatarProps {
  size?: AvatarSize
}

function NavAvatarInner({ size = 'md' }: NavAvatarProps) {
  const identity = useNavIdentity()

  return (
    <Avatar
      handle={identity?.handle}
      imageUrl={identity?.imageUrl}
      placeholder={!identity?.handle}
      size={size}
    />
  )
}

export function NavAvatar(props: NavAvatarProps) {
  return (
    <Providers>
      <NavAvatarInner {...props} />
    </Providers>
  )
}
