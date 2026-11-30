import { Checkbox as CheckboxPrimitive } from 'radix-ui'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

interface CheckboxProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  label: ReactNode
  name: FieldPath<TFieldValues>
}

function CheckboxBase({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'peer focus-ring border-border-strong bg-card aria-invalid:border-negative data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground size-4.5 shrink-0 cursor-pointer touch-manipulation rounded-sm border transition-colors duration-150 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      data-slot="checkbox"
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="flex items-center justify-center text-current"
        data-slot="checkbox-indicator"
      >
        <svg
          aria-hidden="true"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

function Checkbox<TFieldValues extends FieldValues>({
  control,
  label,
  name,
}: CheckboxProps<TFieldValues>) {
  const { t } = useTranslation()
  const { field, fieldState } = useController({ control, name })
  const error = getFieldErrorKey(fieldState.error)
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm" htmlFor={id}>
        <CheckboxBase
          aria-describedby={error ? errorId : undefined}
          aria-invalid={error ? true : undefined}
          checked={Boolean(field.value)}
          id={id}
          name={field.name}
          onBlur={field.onBlur}
          onCheckedChange={(checked) => field.onChange(checked === true)}
          ref={field.ref}
        />
        <span className="select-none">{label}</span>
      </label>
      <p
        aria-live="polite"
        className="text-destructive min-h-4 text-xs"
        id={errorId}
        role={error ? 'alert' : undefined}
      >
        {error ? t(error) : null}
      </p>
    </div>
  )
}

export { Checkbox, CheckboxBase }
