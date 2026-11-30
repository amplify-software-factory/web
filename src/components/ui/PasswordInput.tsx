import { FormField, type FormFieldVariant } from 'components/forms/FormField'
import { INPUT_END_SLOT_CLASS, InputBase } from 'components/ui/Input'
import { Eye, EyeOff } from 'lucide-react'
import { type ComponentProps, useState } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import 'providers/i18n-config'

interface PasswordInputProps<TFieldValues extends FieldValues>
  extends Omit<ComponentProps<'input'>, 'type'> {
  control: Control<TFieldValues>
  hint?: string
  label: string
  labelHint?: string
  name: FieldPath<TFieldValues>
  variant?: FormFieldVariant
}

function PasswordInput<TFieldValues extends FieldValues>({
  control,
  hint,
  label,
  labelHint,
  name,
  variant = 'stacked',
  ...props
}: PasswordInputProps<TFieldValues>) {
  const [visible, setVisible] = useState(false)
  const { t } = useTranslation()
  const { field, fieldState } = useController({ control, name })
  const error = getFieldErrorKey(fieldState.error)
  const describedBy = error || hint ? `${name}-message` : undefined
  const toggleLabel = visible ? t('common.hidePassword') : t('common.showPassword')
  const Icon = visible ? EyeOff : Eye

  return (
    <FormField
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
          className="pr-10"
          id={name}
          type={visible ? 'text' : 'password'}
          variant={variant}
          {...field}
          value={field.value ?? ''}
          {...props}
        />
        <button
          aria-label={toggleLabel}
          aria-pressed={visible}
          className={`focus-ring absolute inset-y-0 right-0 flex cursor-pointer touch-manipulation items-center justify-center rounded-md transition-colors ${INPUT_END_SLOT_CLASS[variant]} ${variant === 'inset' ? 'text-brand hover:text-brand-strong' : 'text-muted-foreground hover:text-foreground'}`}
          onClick={() => setVisible((shown) => !shown)}
          type="button"
        >
          <Icon aria-hidden="true" />
        </button>
      </div>
    </FormField>
  )
}

export { PasswordInput }
