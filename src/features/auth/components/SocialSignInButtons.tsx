import { signInWithRedirect } from 'aws-amplify/auth'
import { AppleIcon } from 'components/icons/AppleIcon'
import { GoogleIcon } from 'components/icons/GoogleIcon'
import { Button } from 'components/ui/Button'
import { Separator } from 'components/ui/Separator'
import { useTranslation } from 'react-i18next'
import { logger } from 'services/logger'
import 'providers/i18n-config'

// WARNING: social sign-in cannot work on the web yet. The Cognito app client has no HTTPS OAuth callback, and
// the only one registered is a mobile scheme, so the redirect would fail. Adding that callback is a backend
// change. Once it lands, set this to true; the handler below is the whole flow.
const SOCIAL_SIGN_IN_ENABLED = false

type SocialProvider = 'Apple' | 'Google'

async function handleSocialSignIn(provider: SocialProvider): Promise<void> {
  try {
    await signInWithRedirect({ provider })
  } catch (error) {
    logger.error('social sign-in redirect failed', {
      provider,
      reason: error instanceof Error ? error.message : String(error),
    })
  }
}

export function SocialSignInButtons() {
  const { t } = useTranslation()

  if (!SOCIAL_SIGN_IN_ENABLED) {
    return null
  }

  return (
    <div className="mt-5 flex flex-col gap-3">
      <Separator label={t('auth.common.orContinueWith')} className="tracking-wide uppercase" />

      <div className="flex flex-col gap-2.5">
        <Button
          className="justify-center gap-2.5"
          onClick={() => handleSocialSignIn('Google')}
          type="button"
          variant="outline"
        >
          <GoogleIcon />
          {t('auth.common.continueWithGoogle')}
        </Button>
        <Button
          className="justify-center gap-2.5"
          onClick={() => handleSocialSignIn('Apple')}
          type="button"
          variant="outline"
        >
          <AppleIcon />
          {t('auth.common.continueWithApple')}
        </Button>
      </div>
    </div>
  )
}
