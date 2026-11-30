import { SKELETON_CLASS } from 'components/ui/skeletonClass'
import { cn } from 'utils/styles/cn'

interface SkeletonProps {
  className?: string
}

// A placeholder block sized like the content it stands for, so nothing moves when the content arrives.
// Same look as `Skeleton.astro`, which reads the same class string.
function Skeleton({ className }: SkeletonProps) {
  return <span aria-hidden="true" className={cn(SKELETON_CLASS, 'block', className)} />
}

export { Skeleton }
