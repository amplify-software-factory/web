import type { ReactNode } from 'react'

interface FormErrorProps {
  message?: string | null
}

export function FormError({ message }: FormErrorProps): ReactNode {
  return (
    <p className="text-destructive min-h-5 text-sm" role={message ? 'alert' : undefined}>
      {message ?? null}
    </p>
  )
}
