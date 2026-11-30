import { ROUTE } from 'const/routes'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

const TERMS_LINK_CLASS = 'focus-ring rounded-sm font-medium text-brand hover:underline'

// The sign-up consent line; "Terms" and "Privacy" link to their pages.
export function TermsConsentLabel() {
  const { t } = useTranslation()

  return (
    <span>
      {t('auth.signUp.termsPrefix')}{' '}
      <a className={TERMS_LINK_CLASS} href={ROUTE.TERMS}>
        {t('auth.signUp.termsTerms')}
      </a>{' '}
      {t('auth.signUp.termsSeparator')}{' '}
      <a className={TERMS_LINK_CLASS} href={ROUTE.PRIVACY}>
        {t('auth.signUp.termsPrivacy')}
      </a>
    </span>
  )
}
