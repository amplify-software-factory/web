import { MoonIcon } from 'components/icons/MoonIcon'
import { SunIcon } from 'components/icons/SunIcon'
import { DEFAULT_THEME, THEME_CLASS, type Theme } from 'const/theme'
import 'providers/i18n-config'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { applyTheme, writeStoredTheme } from 'services/theme-preference'
import { cn } from 'utils/styles/cn'

interface ThemeToggleProps {
  className?: string
  shape?: 'rounded' | 'pill'
}

export function ThemeToggle({ className, shape = 'rounded' }: ThemeToggleProps) {
  const { t } = useTranslation()
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME)

  useEffect(() => {
    setTheme(document.documentElement.classList.contains(THEME_CLASS) ? 'dark' : 'light')
  }, [])

  const isDark = theme === 'dark'
  const ThemeIcon = isDark ? SunIcon : MoonIcon

  function handleToggle() {
    const nextTheme: Theme = isDark ? 'light' : 'dark'
    applyTheme(document.documentElement, nextTheme)
    writeStoredTheme(nextTheme)
    setTheme(nextTheme)
  }

  return (
    <button
      type="button"
      aria-label={isDark ? t('shell.switchToLightTheme') : t('shell.switchToDarkTheme')}
      onClick={handleToggle}
      className={cn(
        'focus-ring border-input bg-card text-muted-foreground hover:text-foreground flex size-11 touch-manipulation items-center justify-center border transition-colors',
        shape === 'pill' ? 'rounded-full sm:size-8' : 'rounded-lg sm:size-9',
        className,
      )}
    >
      <ThemeIcon className="size-4.5" />
    </button>
  )
}
