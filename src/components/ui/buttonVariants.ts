import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  "group/button focus-ring aria-invalid:border-destructive relative inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all duration-150 select-none active:not-aria-[haspopup]:translate-y-px active:not-aria-[haspopup]:brightness-95 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: { size: 'default', variant: 'default' },
    variants: {
      size: {
        default:
          'text-body h-10 gap-2 px-4 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5',
        icon: 'size-10',
        'icon-sm': 'size-8',
        lg: 'text-body-md h-12 gap-2 rounded-2xl px-6 font-semibold has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5',
        sm: "text-label h-8 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
      },
      variant: {
        default: 'bg-primary text-primary-foreground shadow-sm hover:brightness-110',
        destructive: 'bg-destructive text-destructive-foreground hover:brightness-110',
        ghost:
          'text-muted-foreground hover:bg-secondary hover:text-foreground aria-expanded:bg-secondary aria-expanded:text-foreground',
        link: 'text-link underline-offset-4 hover:underline',
        outline:
          'border-border-strong bg-card text-foreground hover:bg-secondary aria-expanded:bg-secondary',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-border aria-expanded:bg-border',
      },
    },
  },
)
