import { throwError } from 'api/backend-error'
import { generateClient } from 'aws-amplify/data'
import type { Schema } from 'schema-types/client-schema'
import type {
  ApprovalAbility,
  RoleAccessLevel,
  RoleBaseLevel,
  RoleFeature,
} from 'schema-types/enum-values'

const client = generateClient<Schema>()

export interface OrganizationRole {
  approvalAbilities: ApprovalAbility[]
  baseLevel: RoleBaseLevel | null
  defaultRoleKey: string | null
  featureAccess: { feature: RoleFeature; level: RoleAccessLevel }[]
  id: string
  memberCount: number
  name: string
}

export interface OrganizationRoleWrite {
  approvalAbilities: ApprovalAbility[]
  baseLevel: RoleBaseLevel
  featureAccess: { feature: RoleFeature; level: RoleAccessLevel }[]
  name: string
}

export async function listOrganizationRoles(organizationId: string): Promise<OrganizationRole[]> {
  const { data, errors } = await client.queries.listOrganizationRoles({ organizationId })
  throwError(errors, 'listOrganizationRoles')
  return (data ?? []).flatMap((role) =>
    role?.id
      ? [
          {
            approvalAbilities: (role.approvalAbilities ?? []).filter(
              (ability): ability is ApprovalAbility => ability !== null,
            ),
            baseLevel: role.baseLevel ?? null,
            defaultRoleKey: role.defaultRoleKey ?? null,
            featureAccess: (role.featureAccess ?? []).flatMap((entry) =>
              entry?.feature && entry.level ? [{ feature: entry.feature, level: entry.level }] : [],
            ),
            id: role.id,
            memberCount: role.memberCount ?? 0,
            name: role.name ?? '',
          },
        ]
      : [],
  )
}

export async function createOrganizationRole(
  organizationId: string,
  input: OrganizationRoleWrite,
): Promise<string> {
  const { data, errors } = await client.mutations.createOrganizationRole({
    ...input,
    organizationId,
  })
  throwError(errors, 'createOrganizationRole')
  if (!data?.roleId) {
    throw new Error('createOrganizationRole returned no roleId')
  }
  return data.roleId
}

export async function updateOrganizationRole(
  roleId: string,
  input: OrganizationRoleWrite,
): Promise<void> {
  const { errors } = await client.mutations.updateOrganizationRole({ ...input, roleId })
  throwError(errors, 'updateOrganizationRole')
}

export async function deleteOrganizationRole(roleId: string): Promise<void> {
  const { errors } = await client.mutations.manageOrganizationRole({ action: 'DELETE', roleId })
  throwError(errors, 'manageOrganizationRole')
}
