import { FormField } from 'components/forms/FormField'
import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from 'input-otp'
import { MinusIcon } from 'lucide-react'
import { type ComponentProps, useContext } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

const OTP_LENGTH = 6

interface OtpInputProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  hint?: string
  label: string
  labelHint?: string
  length?: number
  name: FieldPath<TFieldValues>
  onComplete?: () => void
}

function InputOTPBase({
  className,
  containerClassName,
  ...props
}: ComponentProps<typeof OTPInput> & { containerClassName?: string }) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn('flex items-center gap-2 has-disabled:opacity-50', containerClassName)}
      className={cn('disabled:cursor-not-allowed', className)}
      spellCheck={false}
      {...props}
    />
  )
}

function InputOTPGroupBase({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn('flex items-center gap-1.5', className)}
      {...props}
    />
  )
}

function InputOTPSlotBase({
  index,
  className,
  ...props
}: ComponentProps<'div'> & { index: number }) {
  const inputOTPContext = useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        'border-border bg-card text-foreground text-subheading aria-invalid:border-negative data-[active=true]:border-brand data-[active=true]:ring-brand-soft relative flex size-11 items-center justify-center rounded-xl border font-mono tabular-nums transition-[border-color,box-shadow] duration-200 data-[active=true]:ring-4',
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      ) : null}
    </div>
  )
}

function InputOTPSeparatorBase({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-otp-separator"
      className={cn('text-muted-foreground flex items-center', className)}
      {...props}
    >
      <MinusIcon aria-hidden="true" className="size-4" />
    </div>
  )
}

function OtpInput<TFieldValues extends FieldValues>({
  control,
  hint,
  label,
  labelHint,
  length = OTP_LENGTH,
  name,
  onComplete,
}: OtpInputProps<TFieldValues>) {
  const { field, fieldState } = useController({ control, name })
  const error = getFieldErrorKey(fieldState.error)
  const describedBy = error || hint ? `${name}-message` : undefined
  const splitAt = Math.ceil(length / 2)
  const firstGroup = Array.from({ length: splitAt }, (_, index) => index)
  const secondGroup = Array.from({ length: length - splitAt }, (_, index) => index + splitAt)

  return (
    <FormField error={error} hint={hint} htmlFor={name} label={label} labelHint={labelHint}>
      <InputOTPBase
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        autoComplete="one-time-code"
        containerClassName="justify-center"
        id={name}
        inputMode="numeric"
        maxLength={length}
        name={field.name}
        onBlur={field.onBlur}
        onChange={field.onChange}
        onComplete={onComplete}
        pattern={REGEXP_ONLY_DIGITS}
        ref={field.ref}
        value={field.value ?? ''}
      >
        <InputOTPGroupBase>
          {firstGroup.map((index) => (
            <InputOTPSlotBase index={index} key={index} />
          ))}
        </InputOTPGroupBase>
        <InputOTPSeparatorBase />
        <InputOTPGroupBase>
          {secondGroup.map((index) => (
            <InputOTPSlotBase index={index} key={index} />
          ))}
        </InputOTPGroupBase>
      </InputOTPBase>
    </FormField>
  )
}

export { InputOTPBase, InputOTPGroupBase, InputOTPSeparatorBase, InputOTPSlotBase, OtpInput }
