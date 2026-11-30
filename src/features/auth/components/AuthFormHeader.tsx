import type { ReactNode } from 'react'

interface AuthFormHeaderProps {
  leading: ReactNode
  subtitle: ReactNode
  title: string
}

// The top of every auth form: a leading mark, then the title and a short subtitle.
export function AuthFormHeader({ leading, subtitle, title }: AuthFormHeaderProps) {
  return (
    <header className="flex flex-col">
      {leading}
      <h1 className="font-heading text-title-sm mt-4">{title}</h1>
      <p className="min-h-lines-2 text-body text-muted-foreground mt-2 leading-relaxed">
        {subtitle}
      </p>
    </header>
  )
}
