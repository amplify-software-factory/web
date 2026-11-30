import { Label } from 'components/ui/Label'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from 'utils/styles/cn'
// `stacked`: label above a bordered control. `inset`: the label sits inside one bordered card with a borderless
// control (the sign-in fields); the card takes the focus and invalid states.
export type FormFieldVariant = 'stacked' | 'inset'
interface FormFieldProps {
  children: ReactNode
  counter?: { max: number; used: number }
  error?: string
  hint?: string
  htmlFor: string
  label: string
  labelHint?: string
  variant?: FormFieldVariant
}
export function FormField({
  children,
  counter,
  error,
  hint,
  htmlFor,
  label,
  labelHint,
  variant = 'stacked',
}: FormFieldProps): ReactNode {
  const { t } = useTranslation()
  const messageId = `${htmlFor}-message`
  const message = error ?? hint
  const over = counter ? counter.used > counter.max : false
  const inset = variant === 'inset'
  const labelRow = (
    <div className="flex items-baseline justify-between gap-2">
      <Label
        className={
          inset
            ? 'text-badge text-muted-foreground font-semibold tracking-widest uppercase'
            : undefined
        }
        htmlFor={htmlFor}
      >
        {label}
        {labelHint ? (
          <span className="text-muted-foreground font-normal">{t(labelHint)}</span>
        ) : null}
      </Label>
      {counter ? (
        <span
          aria-hidden="true"
          className={`shrink-0 text-xs tabular-nums ${over ? 'text-destructive' : 'text-muted-foreground'}`}
        >
          {counter.used}/{counter.max}
        </span>
      ) : null}
    </div>
  )
  return (
    <div className={inset ? 'flex flex-col' : 'flex flex-col gap-1.5'}>
      {inset ? (
        <div
          className={cn(
            'bg-card focus-within:border-brand focus-within:ring-brand-soft flex flex-col gap-0.5 rounded-2xl border px-4 py-2.5 transition-[border-color,box-shadow] duration-200 focus-within:ring-4',
            error ? 'border-negative' : 'border-border',
          )}
        >
          {labelRow}
          {children}
        </div>
      ) : (
        <>
          {labelRow}
          {children}
        </>
      )}
      <p
        aria-live="polite"
        className={cn(
          'text-xs',
          error ? 'text-destructive' : 'text-muted-foreground',
          // Inset fields sit tight in a stack; their message takes room only when there is one.
          inset ? message && 'mt-1.5' : 'min-h-4',
        )}
        id={messageId}
        role={error ? 'alert' : undefined}
      >
        {message ? t(message) : null}
      </p>
    </div>
  )
}
