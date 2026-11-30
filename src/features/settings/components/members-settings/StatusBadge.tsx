interface StatusBadgeProps {
  label: string
}

export function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <span className="bg-secondary text-caption-sm text-muted-foreground rounded-full px-2 py-0.5">
      {label}
    </span>
  )
}
