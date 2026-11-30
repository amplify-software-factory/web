import { FormField } from 'components/forms/FormField'
import type { ComponentProps } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { cn } from 'utils/styles/cn'

interface TextareaProps<TFieldValues extends FieldValues> extends ComponentProps<'textarea'> {
  control: Control<TFieldValues>
  counterMax?: number
  hint?: string
  label: string
  labelHint?: string
  name: FieldPath<TFieldValues>
}

function TextareaBase({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        'focus-ring rounded-control border-border-strong bg-card text-body placeholder:text-muted-foreground focus-visible:border-brand aria-invalid:border-negative flex field-sizing-content min-h-24 w-full min-w-0 border px-3.5 py-2 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-70',
        className,
      )}
      data-slot="textarea"
      {...props}
    />
  )
}

function Textarea<TFieldValues extends FieldValues>({
  control,
  counterMax,
  hint,
  label,
  labelHint,
  name,
  rows = 4,
  ...props
}: TextareaProps<TFieldValues>) {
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
    >
      <TextareaBase
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        id={name}
        rows={rows}
        {...field}
        value={field.value ?? ''}
        {...props}
      />
    </FormField>
  )
}

export { Textarea, TextareaBase }
