import { cn } from 'utils/styles/cn'

interface SeparatorProps {
  className?: string
  label?: string
  orientation?: 'horizontal' | 'vertical'
}

function Separator({ className, label, orientation = 'horizontal' }: SeparatorProps) {
  if (label) {
    return (
      <div
        aria-hidden="true"
        className={cn('text-muted-foreground flex items-center gap-3 text-xs', className)}
      >
        <span className="bg-border h-px flex-1" />
        <span>{label}</span>
        <span className="bg-border h-px flex-1" />
      </div>
    )
  }

  if (orientation === 'vertical') {
    return <div aria-hidden="true" className={cn('bg-border w-px self-stretch', className)} />
  }

  return <hr className={cn('bg-border h-px w-full border-0', className)} />
}

export { Separator }
