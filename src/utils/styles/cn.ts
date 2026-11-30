import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// tailwind-merge only knows Tailwind's default scale. Without our names it reads `text-caption-sm` as a
// colour and drops `text-muted-foreground` beside it, and keeps `shadow-sm` beside `shadow-glow-brand`.
// Keep these lists in step with the `--text-*` and `--shadow-*` tokens in tokens.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      shadow: ['card', 'pop', 'frame', 'glow-brand'],
      text: [
        'display',
        'title',
        'title-sm',
        'hero',
        'heading',
        'subheading',
        'card-title',
        'body',
        'body-md',
        'body-sm',
        'label',
        'caption',
        'caption-sm',
        'badge',
        'overline',
        'code',
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
