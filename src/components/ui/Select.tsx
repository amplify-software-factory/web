import { FormField } from 'components/forms/FormField'
import type { ComponentProps } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { cn } from 'utils/styles/cn'

interface SelectOption {
  label: string
  value: string
}

interface SelectProps<TFieldValues extends FieldValues>
  extends Omit<ComponentProps<'select'>, 'children'> {
  control: Control<TFieldValues>
  hint?: string
  label: string
  labelHint?: string
  name: FieldPath<TFieldValues>
  options: readonly SelectOption[]
}

function SelectBase({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'focus-ring rounded-control border-border-strong bg-card text-body focus-visible:border-brand aria-invalid:border-negative h-10 w-full min-w-0 cursor-pointer border px-3.5 py-1 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-70',
        className,
      )}
      data-slot="select"
      {...props}
    />
  )
}

function Select<TFieldValues extends FieldValues>({
  control,
  hint,
  label,
  labelHint,
  name,
  options,
  ...props
}: SelectProps<TFieldValues>) {
  const { field, fieldState } = useController({ control, name })
  const error = getFieldErrorKey(fieldState.error)
  const describedBy = error || hint ? `${name}-message` : undefined

  return (
    <FormField error={error} hint={hint} htmlFor={name} label={label} labelHint={labelHint}>
      <SelectBase
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        id={name}
        {...field}
        value={field.value ?? ''}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectBase>
    </FormField>
  )
}

export type { SelectOption }
export { Select, SelectBase }
