import type { ComponentProps } from 'react'
export function PlusIcon({ className = 'size-4', ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
