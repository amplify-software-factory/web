import { RadioGroup as RadioGroupPrimitive } from 'radix-ui'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { getFieldErrorKey } from 'utils/errors/getFieldErrorKey'
import { cn } from 'utils/styles/cn'
import 'providers/i18n-config'

interface RadioOption {
  // Shown under the label in the tile variant only.
  description?: ReactNode
  // A drawn glyph for the tile variant: a lucide-react icon, scaled at the call site.
  icon?: ReactNode
  label: ReactNode
  testId: string
  value: string
}

interface RadioGroupProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  description?: ReactNode
  legend: ReactNode
  name: FieldPath<TFieldValues>
  options: readonly RadioOption[]
  // default (unset): compact inline pills, the look existing callers rely on.
  // tile: glyph, label and role in a tile, with an ink accent when selected. Never gold, which stays on the primary act.
  // chip: one choice out of several as pills, with the label above them (DESIGN.md: Chips and toggle pills).
  variant?: 'default' | 'tile' | 'chip'
}

function RadioGroupBase({ className, ...props }: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      className={cn('flex gap-2', className)}
      data-slot="radio-group"
      {...props}
    />
  )
}

function RadioGroup<TFieldValues extends FieldValues>({
  control,
  description,
  legend,
  name,
  options,
  variant = 'default',
}: RadioGroupProps<TFieldValues>) {
  const { t } = useTranslation()
  const { field, fieldState } = useController({ control, name })
  const error = getFieldErrorKey(fieldState.error)
  const id = useId()
  const errorId = `${id}-error`
  const helperId = `${id}-helper`
  const isTile = variant === 'tile'
  const isChip = variant === 'chip'

  return (
    <fieldset className="flex flex-col gap-1.5" aria-describedby={error ? errorId : undefined}>
      <legend
        className={cn(
          'mb-1.5 font-medium',
          isChip ? 'text-label text-muted-foreground' : 'text-sm',
        )}
      >
        {legend}
      </legend>
      {description ? (
        <p className="text-muted-foreground text-xs" id={helperId}>
          {description}
        </p>
      ) : null}
      <RadioGroupBase
        aria-describedby={
          cn(description ? helperId : undefined, error ? errorId : undefined) || undefined
        }
        aria-invalid={error ? true : undefined}
        className={cn(isTile && 'gap-2.5', isChip && 'flex-wrap')}
        name={name}
        onBlur={field.onBlur}
        onValueChange={field.onChange}
        ref={field.ref}
        value={field.value ?? undefined}
      >
        {options.map((option) => {
          const optionId = `${id}-${option.value}`

          if (isChip) {
            // The native radio stays for keyboard and screen readers (arrow keys move the choice); the pill is
            // the visible control and takes the focus ring and the selected fill from it.
            return (
              <label
                className="border-border-strong bg-card text-foreground text-label hover:bg-secondary has-[[data-state=checked]]:border-foreground has-[[data-state=checked]]:bg-foreground has-[[data-state=checked]]:text-background has-[:focus-visible]:outline-ring has-[[data-state=checked]]:hover:bg-foreground inline-flex h-11 cursor-pointer items-center rounded-full border px-3.5 transition-colors duration-150 select-none active:scale-98 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 sm:h-9"
                htmlFor={optionId}
                key={option.value}
              >
                <RadioGroupPrimitive.Item
                  className="sr-only"
                  data-slot="radio-group-item"
                  data-testid={option.testId}
                  id={optionId}
                  value={option.value}
                />
                {option.label}
              </label>
            )
          }
          if (isTile) {
            // A tile: the drawn glyph over the label over a one-line role. The selected state carries
            // an ink accent, not a second gold leaf. The native radio stays for keyboard + SR; the
            // tile is the visible control. Resting state is fully visible, so reduced-motion loses
            // nothing.
            return (
              <label
                className={cn(
                  'group/tile border-input ease-emphasized has-[:focus-visible]:outline-ring relative flex flex-1 cursor-pointer flex-col items-center gap-2 rounded-lg border bg-transparent px-3 py-4 text-center transition-[color,background-color,border-color,transform] duration-300 select-none active:scale-[0.985] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
                  // When the group is invalid, the tiles carry the form's vermilion invalid edge like the
                  // other fields, so the error state reads one language. The selected accent and focus
                  // ring still layer on top.
                  error && 'border-destructive',
                  'has-[[data-state=checked]]:border-human has-[[data-state=checked]]:bg-human/10 has-[[data-state=checked]]:text-foreground',
                )}
                htmlFor={optionId}
                key={option.value}
              >
                <RadioGroupPrimitive.Item
                  className="sr-only"
                  data-slot="radio-group-item"
                  data-testid={option.testId}
                  id={optionId}
                  value={option.value}
                >
                  <RadioGroupPrimitive.Indicator />
                </RadioGroupPrimitive.Item>
                {option.icon ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      // The chosen glyph gives one confident rise as it fills with its accent. On the house curve,
                      // transform-only (GPU-cheap); the global prefers-reduced-motion rule freezes it to
                      // the resting state while the colour flood still reads.
                      'ease-emphasized flex size-9 scale-100 items-center justify-center rounded-full transition-[color,background-color,scale] duration-300 group-has-[[data-state=checked]]/tile:scale-110',
                      'bg-human/10 text-human group-has-[[data-state=checked]]/tile:bg-human/20',
                    )}
                  >
                    {option.icon}
                  </span>
                ) : null}
                <span className="text-sm font-medium">{option.label}</span>
                {option.description ? (
                  <span className="text-muted-foreground text-xs leading-snug">
                    {option.description}
                  </span>
                ) : null}
              </label>
            )
          }

          return (
            <label
              className="border-input has-[:focus-visible]:border-ring has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[:focus-visible]:ring-ring/50 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border bg-transparent px-3 py-2 text-sm transition-colors has-[:focus-visible]:ring-3"
              htmlFor={optionId}
              key={option.value}
            >
              <RadioGroupPrimitive.Item
                className="peer border-input focus-visible:border-ring focus-visible:ring-ring/50 data-[state=checked]:border-primary-foreground data-[state=checked]:bg-primary-foreground size-4.5 shrink-0 cursor-pointer touch-manipulation rounded-full border bg-transparent transition-colors outline-none focus-visible:ring-3 active:brightness-95"
                data-slot="radio-group-item"
                data-testid={option.testId}
                id={optionId}
                value={option.value}
              >
                <RadioGroupPrimitive.Indicator
                  className="after:bg-primary flex size-full items-center justify-center after:block after:size-2 after:rounded-full after:content-['']"
                  data-slot="radio-group-indicator"
                />
              </RadioGroupPrimitive.Item>
              <span className="select-none">{option.label}</span>
            </label>
          )
        })}
      </RadioGroupBase>
      <p
        aria-live="polite"
        className="text-destructive min-h-4 text-xs"
        id={errorId}
        role={error ? 'alert' : undefined}
      >
        {error ? t(error) : null}
      </p>
    </fieldset>
  )
}

export { RadioGroup, RadioGroupBase }
