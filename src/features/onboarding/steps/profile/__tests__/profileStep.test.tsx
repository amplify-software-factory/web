import { fireEvent, screen, waitFor } from '@testing-library/react'
import { BackendError } from 'api/backend-error'
import {
  completeOnboarding,
  type OnboardingProfile,
  skipOnboarding,
} from 'api/organization-onboarding-api'
import { updateOrganizationProfile } from 'api/organization-profile-api'
import { OnboardingFlow } from 'features/onboarding/components/OnboardingFlow'
import { i18next } from 'providers/i18n-config'
import { leaveOnboarding } from 'services/navigation'
import { renderWithProviders } from 'test/renderWithProviders'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/organization-onboarding-api', () => ({
  completeOnboarding: vi.fn(),
  getOnboardingProfile: vi.fn(),
  recordOnboardingStep: vi.fn(),
  skipOnboarding: vi.fn(),
}))
vi.mock('api/organization-profile-api', () => ({ updateOrganizationProfile: vi.fn() }))
vi.mock('services/navigation', () => ({
  goToHome: vi.fn(),
  goToOnboarding: vi.fn(),
  leaveOnboarding: vi.fn(),
}))

const mockedSave = vi.mocked(updateOrganizationProfile)
const mockedComplete = vi.mocked(completeOnboarding)
const mockedSkip = vi.mocked(skipOnboarding)
const mockedLeave = vi.mocked(leaveOnboarding)

const PROFILE: OnboardingProfile = {
  companyName: '',
  furthestStep: 'PROFILE',
  organizationId: 'org-1',
  status: 'IN_PROGRESS',
  websiteUrl: '',
}

function renderFlow(profile: OnboardingProfile = PROFILE) {
  renderWithProviders(<OnboardingFlow mode="setup" profile={profile} />)
}

function field(key: string) {
  return screen.getByLabelText(i18next.t(key))
}

function button(key: string) {
  return screen.getByRole('button', { name: i18next.t(key) })
}

beforeEach(() => {
  vi.clearAllMocks()
  mockedSave.mockResolvedValue()
  mockedComplete.mockResolvedValue()
  mockedSkip.mockResolvedValue()
})

describe('the Profile step', () => {
  it('shows the saved name and website', async () => {
    renderFlow({ ...PROFILE, companyName: 'Sampleco Ltd', websiteUrl: 'example.com' })
    expect(
      await screen.findByRole('heading', { level: 1, name: i18next.t('onboardingProfile.title') }),
    ).toBeTruthy()
    expect(field('onboardingProfile.name.label')).toHaveProperty('value', 'Sampleco Ltd')
    expect(field('onboardingProfile.website.label')).toHaveProperty('value', 'example.com')
  })

  it('saves a typed name after the pause, with the step during setup', async () => {
    renderFlow()
    fireEvent.change(field('onboardingProfile.name.label'), { target: { value: 'Sampleco Ltd' } })
    await waitFor(() =>
      expect(mockedSave).toHaveBeenCalledWith({
        name: 'Sampleco Ltd',
        onboardingStep: 'PROFILE',
        organizationId: 'org-1',
        websiteUrl: '',
      }),
    )
  })

  it('shows the reserved-name message without a retry', async () => {
    mockedSave.mockRejectedValue(new BackendError('reserved', 'ORGANIZATION_NAME_RESERVED'))
    renderFlow()
    fireEvent.change(field('onboardingProfile.name.label'), { target: { value: 'Admin' } })
    expect(await screen.findByRole('alert')).toHaveProperty(
      'textContent',
      i18next.t('onboardingProfile.name.reserved'),
    )
    expect(screen.queryByRole('button', { name: i18next.t('onboarding.save.retry') })).toBeNull()
  })

  it('completes setup and leaves', async () => {
    renderFlow()
    fireEvent.click(button('onboarding.actions.openDashboard'))
    await waitFor(() => expect(mockedLeave).toHaveBeenCalledTimes(1))
    expect(mockedComplete).toHaveBeenCalledWith('org-1', {})
  })

  it('skips setup and leaves', async () => {
    renderFlow()
    fireEvent.click(button('onboarding.actions.skip'))
    await waitFor(() => expect(mockedLeave).toHaveBeenCalledTimes(1))
    expect(mockedSkip).toHaveBeenCalledWith('org-1')
  })
})
