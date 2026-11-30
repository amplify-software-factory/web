export type StateTone = 'primary' | 'destructive' | 'link' | 'success' | 'muted'

interface ToneClasses {
  iconBg: string
  iconText: string
  surface: string
}

export const STATE_TONE: Record<StateTone, ToneClasses> = {
  destructive: {
    iconBg: 'bg-destructive/12',
    iconText: 'text-destructive',
    surface: 'border-destructive/20 bg-destructive/8',
  },
  link: {
    iconBg: 'bg-link/12',
    iconText: 'text-link',
    surface: 'border-link/20 bg-link/8',
  },
  muted: {
    iconBg: 'bg-muted',
    iconText: 'text-muted-foreground',
    surface: 'border-border bg-muted/40',
  },
  primary: {
    iconBg: 'bg-primary/12',
    iconText: 'text-primary',
    surface: 'border-primary/20 bg-primary/8',
  },
  success: {
    iconBg: 'bg-success/12',
    iconText: 'text-success',
    surface: 'border-success/20 bg-success/8',
  },
}
