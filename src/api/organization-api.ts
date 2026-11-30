import { throwError } from 'api/backend-error'
import { generateClient } from 'aws-amplify/data'
import { QUERY_KEY } from 'const/query-keys'
import { queryClient } from 'providers/query-client-config'
import type { Schema } from 'schema-types/client-schema'
import type {
  ApprovalAbility,
  OnboardingStatus,
  OrganizationAuthority,
  OrganizationMembershipStatus,
  OrganizationStatus,
  RoleAccessLevel,
  RoleFeature,
} from 'schema-types/enum-values'
export interface OrganizationAccess {
  authority: OrganizationAuthority | null
  membershipStatus: OrganizationMembershipStatus | null
  onboardingStatus: OnboardingStatus | null

  roleName: string | null
}
const client = generateClient<Schema>()

async function requestOrganizationView() {
  const { data, errors } = await client.queries.readOrganization({})
  throwError(errors, 'readOrganization')
  return data
}

// Readers that start together share one request through the query cache. `staleTime: 0` keeps later reads fresh.
export async function readOrganizationView() {
  return queryClient.query({
    queryFn: requestOrganizationView,
    queryKey: QUERY_KEY.ORGANIZATION_VIEW,
    retry: false,
    staleTime: 0,
  })
}

export async function getOrganizationAccess(): Promise<OrganizationAccess | null> {
  const data = await readOrganizationView()
  if (!data) {
    return null
  }
  return {
    authority: data.callerAccess?.authority ?? null,
    membershipStatus: data.callerAccess?.membershipStatus ?? null,
    onboardingStatus: data.onboardingProgress?.status ?? null,
    roleName: data.callerAccess?.roleName ?? null,
  }
}

export interface CallerRoleAccess {
  approvalAbilities: ApprovalAbility[]
  featureAccess: { feature: RoleFeature; level: RoleAccessLevel }[]
  roleName: string | null
}

export async function getCallerRoleAccess(): Promise<CallerRoleAccess | null> {
  const data = await readOrganizationView()
  if (!data?.callerAccess) {
    return null
  }
  return {
    approvalAbilities: (data.callerAccess.approvalAbilities ?? []).filter(
      (ability): ability is ApprovalAbility => ability !== null,
    ),
    featureAccess: (data.callerAccess.featureAccess ?? []).flatMap((entry) =>
      entry?.feature && entry.level ? [{ feature: entry.feature, level: entry.level }] : [],
    ),
    roleName: data.callerAccess.roleName ?? null,
  }
}

export async function getOrganizationId(): Promise<string | null> {
  const data = await readOrganizationView()
  return data?.organizationId ?? null
}

export async function requireOrganizationId(): Promise<string> {
  const organizationId = await getOrganizationId()
  if (!organizationId) {
    throw new Error('No organization for this change.')
  }
  return organizationId
}

export async function getOrganizationStatus(): Promise<OrganizationStatus | null> {
  const data = await readOrganizationView()
  return data?.status ?? null
}

async function runOrganizationLifecycle(
  organizationId: string,
  action: 'DEACTIVATE' | 'REACTIVATE' | 'DELETE',
): Promise<void> {
  const { errors } = await client.mutations.manageOrganization({ action, organizationId })
  throwError(errors, 'manageOrganization')
}

export async function deactivateOrganization(organizationId: string): Promise<void> {
  await runOrganizationLifecycle(organizationId, 'DEACTIVATE')
}

export async function reactivateOrganization(organizationId: string): Promise<void> {
  await runOrganizationLifecycle(organizationId, 'REACTIVATE')
}

export async function deleteOrganization(organizationId: string): Promise<void> {
  await runOrganizationLifecycle(organizationId, 'DELETE')
}
