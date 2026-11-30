import { Button } from 'components/ui/Button'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface AuthSubmitButtonProps {
  children: ReactNode
  disabled?: boolean
  loading?: boolean
  showArrow?: boolean
}

// The primary action of every auth form.
export function AuthSubmitButton({
  children,
  disabled = false,
  loading = false,
  showArrow = true,
}: AuthSubmitButtonProps) {
  return (
    <Button
      className="shadow-glow-brand mt-1"
      disabled={disabled}
      fullWidth
      loading={loading}
      size="lg"
      type="submit"
    >
      {children}
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="transition-transform group-hover/button:translate-x-1"
          data-icon="inline-end"
        />
      ) : null}
    </Button>
  )
}
