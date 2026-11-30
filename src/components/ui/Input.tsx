import { FormField, type FormFieldVariant } from 'components/forms/FormField'
import type { ComponentProps, ReactNode } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { cn } from 'utils/styles/cn'

interface InputProps<TFieldValues extends FieldValues> extends ComponentProps<'input'> {
  control: Control<TFieldValues>
  counterMax?: number
  endIcon?: ReactNode
  hint?: string
  label: string
  labelHint?: string
  name: FieldPath<TFieldValues>
  variant?: FormFieldVariant
}

interface InputBaseProps extends ComponentProps<'input'> {
  variant?: FormFieldVariant
}

// In `inset` the surrounding FormField card draws the border, focus and invalid states, so the control is bare.
const INPUT_VARIANT_CLASS: Record<FormFieldVariant, string> = {
  inset: 'h-9 bg-transparent outline-none',
  stacked:
    'focus-ring h-10 rounded-control border border-border-strong bg-card px-3.5 py-1 focus-visible:border-brand aria-invalid:border-negative',
}

// The trailing icon or button slot beside the control, sized per variant.
export const INPUT_END_SLOT_CLASS: Record<FormFieldVariant, string> = {
  inset: 'w-9 [&_svg]:size-5',
  stacked: 'w-10 [&_svg]:size-4',
}

function InputBase({ className, type, variant = 'stacked', ...props }: InputBaseProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'text-body file:text-foreground file:text-label placeholder:text-muted-foreground w-full min-w-0 transition-colors duration-150 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-70',
        INPUT_VARIANT_CLASS[variant],
        className,
      )}
      {...props}
    />
  )
}

function Input<TFieldValues extends FieldValues>({
  control,
  counterMax,
  endIcon,
  hint,
  label,
  labelHint,
  name,
  variant = 'stacked',
  ...props
}: InputProps<TFieldValues>) {
  const { field, fieldState } = useController({ control, name })
  const error = getFieldErrorKey(fieldState.error)
  const describedBy = error || hint ? `${name}-message` : undefined
  const counter =
    counterMax === undefined
      ? undefined
      : { max: counterMax, used: [...String(field.value ?? '')].length }

  return (
    <FormField
      counter={counter}
      error={error}
      hint={hint}
      htmlFor={name}
      label={label}
      labelHint={labelHint}
      variant={variant}
    >
      <div className="relative">
        <InputBase
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={endIcon ? 'pr-10' : undefined}
          id={name}
          variant={variant}
          {...field}
          value={field.value ?? ''}
          {...props}
        />
        {endIcon ? (
          <span
            aria-hidden="true"
            className={`text-brand pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center ${INPUT_END_SLOT_CLASS[variant]}`}
          >
            {endIcon}
          </span>
        ) : null}
      </div>
    </FormField>
  )
}

export { Input, InputBase }
