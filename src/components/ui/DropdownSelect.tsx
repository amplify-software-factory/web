import { ChevronDownIcon } from 'components/icons/ChevronDownIcon'
import { useEffect, useRef, useState } from 'react'
import { cn } from 'utils/styles/cn'

interface DropdownOption {
  label: string
  value: string
}

interface DropdownSelectProps {
  ariaLabel: string
  className?: string
  disabled?: boolean
  onChange: (value: string) => void
  options: DropdownOption[]
  value: string
}

function DropdownSelect({
  ariaLabel,
  className,
  disabled = false,
  onChange,
  options,
  value,
}: DropdownSelectProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = options.find((option) => option.value === value)

  useEffect(() => {
    if (!open) {
      return
    }
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className="relative max-w-full" ref={rootRef}>
      <button
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={ariaLabel}
        disabled={disabled}
        className={cn(
          'focus-ring border-border-strong bg-card text-body hover:bg-secondary inline-flex h-10 max-w-full items-center gap-2 rounded-full border px-4 font-medium transition-colors',
          className,
        )}
        onClick={() => setOpen((isOpen) => !isOpen)}
        type="button"
      >
        <span className="truncate">{current?.label}</span>
        <ChevronDownIcon className="text-muted-foreground size-3 shrink-0" />
      </button>
      {open ? (
        <div className="animate-fade-in border-border bg-card shadow-pop absolute right-0 z-(--z-overlay) mt-2 min-w-50 rounded-xl border p-1">
          {options.map((option) => {
            const selected = option.value === value
            return (
              <button
                aria-current={selected ? 'true' : undefined}
                className={cn(
                  'text-body hover:bg-secondary block w-full rounded-lg px-3 py-2 text-left transition-colors',
                  selected ? 'text-brand font-medium' : 'text-foreground',
                )}
                key={option.value}
                onClick={() => {
                  onChange(option.value)
                  setOpen(false)
                }}
                type="button"
              >
                {option.label}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export { DropdownSelect }
