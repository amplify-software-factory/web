import { throwError } from 'api/backend-error'
import { readOrganizationView } from 'api/organization-api'
import { generateClient } from 'aws-amplify/data'
import type { Schema } from 'schema-types/client-schema'
import type {
  OnboardingStatus,
  OnboardingStep,
  OrganizationAuthority,
} from 'schema-types/enum-values'

interface OnboardingProgress {
  companyName: string
  furthestStep: OnboardingStep | null
  organizationId: string
  status: OnboardingStatus | null
  websiteUrl: string
}

export type OnboardingProfile = OnboardingProgress

export type WorkspaceSetupSummary = {
  authority: OrganizationAuthority | null
  status: OnboardingStatus | null
}

// What completing may record beside the completion itself, such as a product's agreement.
export type OnboardingCompletionArguments = Omit<
  Schema['manageOrganization']['args'],
  'action' | 'organizationId'
>

const client = generateClient<Schema>()

// The organization and what onboarding has saved, read for onboarding. Null when the caller belongs to no
// organization yet.
export async function getOnboardingProfile(): Promise<OnboardingProfile | null> {
  const view = await readOrganizationView()
  if (!view?.organizationId) {
    return null
  }
  const organizationId = view.organizationId
  return {
    companyName: view.name ?? '',
    furthestStep: view.onboardingProgress?.furthestStep ?? null,
    organizationId,
    status: view.onboardingProgress?.status ?? null,
    websiteUrl: view.websiteUrl ?? '',
  }
}

// The Workspace setup card in Settings: the status, and whether the caller may open onboarding.
export async function getWorkspaceSetupSummary(): Promise<WorkspaceSetupSummary | null> {
  const view = await readOrganizationView()
  if (!view?.organizationId) {
    return null
  }
  return {
    authority: view.callerAccess?.authority ?? null,
    status: view.onboardingProgress?.status ?? null,
  }
}

// No name is needed: the organization starts unnamed and an onboarding step fills it in.
export async function createOnboardingOrganization(): Promise<string> {
  const { data, errors } = await client.mutations.createOrganization({})
  throwError(errors, 'createOrganization')
  if (!data?.organizationId) {
    throw new Error('createOrganization returned no organizationId')
  }
  return data.organizationId
}

// Records the furthest step reached, so a later visit reopens there.
export async function recordOnboardingStep(
  organizationId: string,
  onboardingStep: OnboardingStep,
): Promise<void> {
  const { errors } = await client.mutations.updateOrganization({ onboardingStep, organizationId })
  throwError(errors, 'updateOrganization')
}

export async function skipOnboarding(organizationId: string): Promise<void> {
  const { errors } = await client.mutations.manageOrganization({
    action: 'SKIP_ONBOARDING',
    organizationId,
  })
  throwError(errors, 'manageOrganization')
}

// Final for setup. Review calls it again only when it has something new to record.
export async function completeOnboarding(
  organizationId: string,
  extraArguments: OnboardingCompletionArguments = {},
): Promise<void> {
  const { errors } = await client.mutations.manageOrganization({
    action: 'COMPLETE_ONBOARDING',
    ...extraArguments,
    organizationId,
  })
  throwError(errors, 'manageOrganization')
}
