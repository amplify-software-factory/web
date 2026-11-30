import type { ComponentProps } from 'react'

// WARNING: this is the one icon that keeps baked-in fills instead of `currentColor` (web §12). It is a
// registered trademark with four mandated brand colours, and Google's identity guidelines require them
// unchanged; recolouring it to the surrounding text would be both wrong and a brand violation. Every other
// custom icon here themes from `currentColor`.
export function GoogleIcon({ className = 'size-4', ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M9.6 24c0-1.5.3-3 .7-4.4L2.4 13.6A23.9 23.9 0 0 0 0 24c0 3.7.9 7.3 2.4 10.4l7.9-6.1C9.9 26.9 9.6 25.5 9.6 24Z"
        fill="#FBBC05"
      />
      <path
        d="M23.5 9.9c3.3 0 6.3 1.2 8.7 3.1l6.8-6.8A23.5 23.5 0 0 0 23.5.3C14.2.3 6.2 5.6 2.4 13.6l7.9 6C12.1 14 17.3 9.9 23.5 9.9Z"
        fill="#EB4335"
      />
      <path
        d="M23.5 38.1c-6.2 0-11.4-4.1-13.2-9.7l-7.9 6C6.2 42.4 14.2 47.7 23.5 47.7c5.7 0 11.2-2 15.3-5.8l-7.5-5.8c-2.1 1.3-4.8 2-7.8 2Z"
        fill="#34A853"
      />
      <path
        d="M46 24c0-1.4-.2-2.9-.5-4.3H23.5v9.1h12.6c-.6 3-2.4 5.4-4.8 6.9l7.5 5.8C43.1 37.4 46 31.5 46 24Z"
        fill="#4285F4"
      />
    </svg>
  )
}
