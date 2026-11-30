import type { OrganizationRole, OrganizationRoleWrite } from 'api/organization-role-api'
import { APPROVAL_ABILITY_ORDER, ROLE_FEATURE_ORDER } from 'features/settings/utils/roleLabelKeys'
import type {
  ApprovalAbility,
  RoleAccessLevel,
  RoleBaseLevel,
  RoleFeature,
} from 'schema-types/enum-values'

export interface RoleFormValues {
  approvals: Record<ApprovalAbility, boolean>
  baseLevel: RoleBaseLevel
  features: Record<RoleFeature, RoleAccessLevel>
  name: string
}

export function toFormValues(role: OrganizationRole): RoleFormValues {
  const levelOf = (feature: RoleFeature): RoleAccessLevel =>
    role.featureAccess.find((entry) => entry.feature === feature)?.level ?? 'NO_ACCESS'
  return {
    approvals: Object.fromEntries(
      APPROVAL_ABILITY_ORDER.map((ability) => [ability, role.approvalAbilities.includes(ability)]),
    ) as Record<ApprovalAbility, boolean>,
    baseLevel: role.baseLevel ?? 'STANDARD',
    features: Object.fromEntries(
      ROLE_FEATURE_ORDER.map((feature) => [feature, levelOf(feature)]),
    ) as Record<RoleFeature, RoleAccessLevel>,
    name: role.name,
  }
}

export function toRoleWriteInput(values: RoleFormValues): OrganizationRoleWrite {
  return {
    approvalAbilities: APPROVAL_ABILITY_ORDER.filter((ability) => values.approvals[ability]),
    baseLevel: values.baseLevel,
    featureAccess: ROLE_FEATURE_ORDER.map((feature) => ({
      feature,
      level: values.features[feature],
    })),
    name: values.name.trim(),
  }
}
