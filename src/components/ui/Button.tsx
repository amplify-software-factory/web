import type { VariantProps } from 'class-variance-authority'
import { buttonVariants } from 'components/ui/buttonVariants'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from 'utils/styles/cn'

type ButtonIntent = keyof typeof BUTTON_INTENTS
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>
type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>

const BUTTON_INTENTS = {
  cta: { size: 'default', variant: 'default' },
} as const satisfies Record<string, { size: ButtonSize; variant: ButtonVariant }>

type ButtonBaseProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

interface ButtonProps extends ButtonBaseProps {
  fullWidth?: boolean
  intent?: ButtonIntent
  loading?: boolean
}

function ButtonBase({
  asChild = false,
  className,
  size = 'default',
  variant = 'default',
  ...props
}: ButtonBaseProps) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      className={cn(buttonVariants({ size, variant }), className)}
      data-size={size}
      data-slot="button"
      data-variant={variant}
      {...props}
    />
  )
}

function Button({
  asChild = false,
  children,
  className,
  disabled,
  fullWidth = false,
  intent,
  loading = false,
  size,
  variant,
  ...props
}: ButtonProps) {
  const preset = intent ? BUTTON_INTENTS[intent] : undefined
  const resolvedSize = size ?? preset?.size ?? 'default'
  const resolvedVariant = variant ?? preset?.variant ?? 'default'

  const showLoadingOverlay = loading && !asChild

  return (
    <ButtonBase
      aria-busy={loading || undefined}
      asChild={asChild}
      className={cn(fullWidth && 'w-full', className)}
      disabled={disabled || loading}
      size={resolvedSize}
      variant={resolvedVariant}
      {...props}
    >
      {showLoadingOverlay ? (
        <>
          <span aria-hidden="true" className="invisible">
            {children}
          </span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner />
          </span>
        </>
      ) : (
        children
      )}
    </ButtonBase>
  )
}

function Spinner({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn(className, 'animate-spin')}
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-90"
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="4"
      />
    </svg>
  )
}

export { Button, ButtonBase, Spinner }
