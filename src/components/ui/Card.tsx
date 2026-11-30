import type { ComponentProps } from 'react'
import { cn } from 'utils/styles/cn'

function CardBase({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'rounded-card border-border bg-card text-card-foreground shadow-card border',
        className,
      )}
      {...props}
    />
  )
}

function CardHeaderBase({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div data-slot="card-header" className={cn('flex flex-col gap-1.5', className)} {...props} />
  )
}

function CardTitleBase({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-title" className={cn('text-card-title', className)} {...props} />
}

function CardDescriptionBase({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('text-body-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

function CardContentBase({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" className={className} {...props} />
}

function CardFooterBase({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-footer" className={cn('flex items-center', className)} {...props} />
}

function Card({ className, ...props }: ComponentProps<'div'>) {
  return <CardBase className={cn('p-5', className)} {...props} />
}

export {
  Card,
  CardBase,
  CardContentBase,
  CardDescriptionBase,
  CardFooterBase,
  CardHeaderBase,
  CardTitleBase,
}
