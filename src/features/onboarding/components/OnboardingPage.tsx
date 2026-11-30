import { ErrorState } from 'components/feedback/ErrorState'
import { Loading } from 'components/feedback/Loading'
import { OnboardingFlow } from 'features/onboarding/components/OnboardingFlow'
import { useEnsureOnboardingOrganization } from 'features/onboarding/hooks/useEnsureOnboardingOrganization'
import { useOnboardingAccess } from 'features/onboarding/hooks/useOnboardingAccess'
import { useOnboardingProfile } from 'features/onboarding/hooks/useOnboardingProfile'
import { useRequireAuth } from 'hooks/useRequireAuth'
import { Providers } from 'providers/Providers'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { goToHome } from 'services/navigation'
import 'providers/i18n-config'

function OnboardingGate() {
  const { t } = useTranslation()
  const { access, retry } = useOnboardingAccess()
  const profile = useOnboardingProfile(access.state === 'allowed')
  const ensured = useEnsureOnboardingOrganization(profile.isSuccess && profile.data === null)
  useEffect(() => {
    if (access.state === 'denied') {
      goToHome()
    }
  }, [access.state])
  if (access.state === 'allowed' && profile.data) {
    return <OnboardingFlow mode={access.mode} profile={profile.data} />
  }
  if (access.state === 'failed' || profile.isError || ensured.failed) {
    return (
      <div className="m-auto w-full max-w-md px-4">
        <ErrorState
          message={t('onboarding.access.loadError')}
          onRetry={() => {
            if (access.state === 'failed') {
              retry()
            } else if (ensured.failed) {
              ensured.retry()
            } else {
              profile.refetch()
            }
          }}
          retryLabel={t('common.retry')}
        />
      </div>
    )
  }
  return <Loading className="m-auto" />
}
// WARNING: the gate mounts while the session check runs, on purpose: waiting would make the two serial (frontend §6.6).
function SignedInOnboarding() {
  const state = useRequireAuth()
  if (state === 'redirecting') {
    return <Loading className="m-auto" />
  }
  return <OnboardingGate />
}
export function OnboardingPage() {
  return (
    <Providers>
      <SignedInOnboarding />
    </Providers>
  )
}
