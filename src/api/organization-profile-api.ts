import { throwError } from 'api/backend-error'
import { generateClient } from 'aws-amplify/data'
import type { Schema } from 'schema-types/client-schema'
import type { OnboardingStep } from 'schema-types/enum-values'

// The organization's name and website, as the onboarding Profile step writes them.
export interface OrganizationProfileWrite {
  name?: string
  onboardingStep?: OnboardingStep
  organizationId: string
  websiteUrl?: string
}

const client = generateClient<Schema>()

export async function updateOrganizationProfile(input: OrganizationProfileWrite): Promise<void> {
  const { errors } = await client.mutations.updateOrganization(input)
  throwError(errors, 'updateOrganization')
}
