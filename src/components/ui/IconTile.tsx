import type { ReactNode } from 'react'
import { cn } from 'utils/styles/cn'

// A soft-tone square holding an icon (DESIGN.md: Icon tile).
interface IconTileProps {
  children: ReactNode
  size?: 'lg' | 'md'
}

function IconTile({ children, size = 'md' }: IconTileProps) {
  return (
    <span
      className={cn(
        'bg-brand-soft text-brand-strong flex shrink-0 items-center justify-center rounded-xl',
        size === 'lg' ? 'size-11' : 'size-9',
      )}
    >
      {children}
    </span>
  )
}

export { IconTile }
