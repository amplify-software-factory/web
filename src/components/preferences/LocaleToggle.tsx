import { LOCALE_LABEL, LOCALES, type Locale } from 'const/locale'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'
import { applyLocale } from 'services/locale-preference'
import { cn } from 'utils/styles/cn'

const LABEL_KEY: Record<Locale, string> = {
  en: 'common.language.en',
  'zh-CN': 'common.language.zhCN',
}
// `pill` is the sign-in header look: a round track with the active language filled in brand.
interface LocaleToggleProps {
  className?: string
  shape?: 'rounded' | 'pill'
}

export function LocaleToggle({ className, shape = 'rounded' }: LocaleToggleProps) {
  const { i18n, t } = useTranslation()
  const current = LOCALES.find((locale) => locale === i18n.language) ?? 'en'
  const pill = shape === 'pill'
  const activeClass = pill ? 'bg-brand text-brand-foreground' : 'bg-accent text-foreground'
  return (
    <fieldset
      aria-label={t('common.language.switch')}
      className={cn(
        'border-input bg-card flex items-center gap-0.5 border p-0.5',
        pill ? 'rounded-full' : 'rounded-lg',
        className,
      )}
    >
      {LOCALES.map((locale) => {
        const active = locale === current
        return (
          <button
            key={locale}
            type="button"
            aria-pressed={active}
            aria-label={t(LABEL_KEY[locale])}
            onClick={() => applyLocale(locale)}
            className={`focus-ring text-label flex min-w-11 touch-manipulation items-center justify-center font-medium transition-colors ${pill ? 'text-caption h-9.5 rounded-full px-3 sm:h-7' : 'h-11 rounded-md px-2 sm:h-8 sm:min-w-9'} ${active ? activeClass : 'text-muted-foreground hover:text-foreground'}`}
          >
            {LOCALE_LABEL[locale]}
          </button>
        )
      })}
    </fieldset>
  )
}
