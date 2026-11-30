import { backendErrorCodeOf } from 'api/backend-error'
import { updateOrganizationProfile } from 'api/organization-profile-api'
import { GridIcon } from 'components/icons/GridIcon'
import { ProfileStep } from 'features/onboarding/steps/profile/components/ProfileStep'
import type { ProfileFormData } from 'features/onboarding/steps/profile/utils/profileSchema'
import type {
  OnboardingStepDefinition,
  OnboardingStepVisit,
} from 'features/onboarding/utils/onboardingStepDefinition'
import { parseWebsiteHost } from 'utils/url/parseWebsiteHost'

const NAME_RESERVED_KEY = 'onboardingProfile.name.reserved'

// The one onboarding step of the template: the organization's name and website, the two fields `createOrganization`
// takes, saved with `updateOrganization` as the user types. A product replaces this folder with its own steps.
export function createProfileStep({
  mode,
  profile,
  setSaveErrorKey,
}: OnboardingStepVisit): OnboardingStepDefinition {
  const sendStep = mode === 'setup'
  const { organizationId } = profile
  let saved: ProfileFormData = { companyName: profile.companyName, websiteUrl: profile.websiteUrl }

  async function save(value: unknown) {
    const values = value as ProfileFormData
    const name = values.companyName.trim()
    const websiteUrl = values.websiteUrl.trim()
    const websiteValid = websiteUrl === '' || parseWebsiteHost(websiteUrl) !== null
    await updateOrganizationProfile({
      // A blank name is not sent (the backend keeps a saved name), and neither is an unusable website.
      name: name === '' ? undefined : name,
      onboardingStep: sendStep ? 'PROFILE' : undefined,
      organizationId,
      websiteUrl: websiteValid ? websiteUrl : undefined,
    }).catch((error: unknown) => {
      if (backendErrorCodeOf(error) === 'ORGANIZATION_NAME_RESERVED') {
        setSaveErrorKey(NAME_RESERVED_KEY)
      }
      throw error
    })
    saved = {
      companyName: name === '' ? saved.companyName : name,
      websiteUrl: websiteValid ? websiteUrl : saved.websiteUrl,
    }
    setSaveErrorKey(null)
  }

  return {
    icon: <GridIcon />,
    initialValue: saved,
    labelKey: 'onboardingProfile.step',
    render: ({ answers, formId, onChange, onContinue }) => (
      <ProfileStep
        defaultValues={answers.PROFILE as ProfileFormData}
        formId={formId}
        hasSavedName={() => saved.companyName !== ''}
        onChange={onChange}
        onContinue={onContinue}
      />
    ),
    save,
    subtitleKey: 'onboardingProfile.subtitle',
    textFields: ['companyName', 'websiteUrl'],
    titleKey: 'onboardingProfile.title',
    widthClass: 'max-w-3xl',
  }
}
