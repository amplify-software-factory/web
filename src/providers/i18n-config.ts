import { projectConfig } from 'config/project-config'
import { DEFAULT_LOCALE, type Locale } from 'const/locale'
import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import { readStoredLocale } from 'services/locale-preference'

declare module 'i18next' {
  interface CustomTypeOptions {
    returnEmptyString: true
  }
}

type Bundle = Record<string, unknown>

const LOCALE_FILES = import.meta.glob<Bundle>('/src/i18n/locales/*/*.json', {
  eager: true,
  import: 'default',
})

// A file's kebab name becomes its camelCase namespace: `ai-agents.json` is read as `aiAgents`, so
// t('aiAgents.…') resolves into that file.
function namespacesFor(locale: Locale): Bundle {
  const folder = `/src/i18n/locales/${locale}/`
  const namespaces: Bundle = {}
  for (const [path, bundle] of Object.entries(LOCALE_FILES)) {
    if (path.startsWith(folder)) {
      const file = path.slice(folder.length, -'.json'.length)
      namespaces[file.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())] = bundle
    }
  }
  return namespaces
}

// The page is static and its shell islands render client-side only, so the stored locale is read at init.
function initialLocale(): Locale {
  return typeof window === 'undefined' ? DEFAULT_LOCALE : readStoredLocale()
}

if (!i18next.isInitialized) {
  void i18next.use(initReactI18next).init({
    fallbackLng: DEFAULT_LOCALE,
    interpolation: {
      defaultVariables: { productName: projectConfig.displayName },
      escapeValue: false,
    },
    lng: initialLocale(),
    resources: {
      en: { translation: namespacesFor('en') },
      'zh-CN': { translation: namespacesFor('zh-CN') },
    },
    returnEmptyString: true,
  })
}

export { i18next }
