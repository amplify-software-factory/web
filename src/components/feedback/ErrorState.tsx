import { Button } from 'components/ui/Button'
import { STATE_TONE, type StateTone } from 'const/state-tone'
import type { ReactNode } from 'react'

interface ErrorStateProps {
  icon?: ReactNode
  message: string
  onRetry?: () => void
  retryLabel?: string
  tone?: StateTone
}

export function ErrorState({
  icon,
  message,
  onRetry,
  retryLabel,
  tone = 'destructive',
}: ErrorStateProps) {
  const toneClasses = STATE_TONE[tone]

  return (
    <div
      className={`flex flex-col items-center rounded-xl border px-6 py-10 text-center ${toneClasses.surface}`}
      role="alert"
    >
      {icon ? (
        <div
          className={`flex size-12 items-center justify-center rounded-full ${toneClasses.iconBg} ${toneClasses.iconText}`}
        >
          {icon}
        </div>
      ) : null}
      <p className="text-body text-foreground mt-5 max-w-md first:mt-0">{message}</p>
      {onRetry && retryLabel ? (
        <Button className="mt-6" onClick={onRetry} size="sm" type="button" variant="outline">
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}
