import type { ReactNode } from 'react'

interface SettingsAlertProps {
  children: ReactNode
}

export function SettingsAlert({ children }: SettingsAlertProps) {
  return (
    <p
      className="border-negative/30 bg-negative/10 text-body-sm text-negative rounded-lg border px-3 py-2.5"
      role="alert"
    >
      {children}
    </p>
  )
}
