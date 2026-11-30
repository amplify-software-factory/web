import { cn } from 'utils/styles/cn'

interface SegmentedOption<TValue extends string> {
  label: string
  value: TValue
}

interface SegmentedControlProps<TValue extends string> {
  className?: string
  disabled?: boolean
  labelledBy: string
  onChange: (value: TValue) => void
  options: SegmentedOption<TValue>[]
  value: TValue
}

function SegmentedControl<TValue extends string>({
  className,
  disabled = false,
  labelledBy,
  onChange,
  options,
  value,
}: SegmentedControlProps<TValue>) {
  return (
    <fieldset
      aria-labelledby={labelledBy}
      className={cn(
        'border-border-strong bg-card m-0 flex w-full min-w-0 items-center rounded-lg border p-0.5',
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            aria-pressed={active}
            className={cn(
              'focus-ring text-caption-sm flex h-7 flex-1 items-center justify-center rounded-md px-3 whitespace-nowrap transition-colors',
              active
                ? 'bg-brand text-brand-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground',
            )}
            disabled={disabled}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        )
      })}
    </fieldset>
  )
}

export { SegmentedControl }
