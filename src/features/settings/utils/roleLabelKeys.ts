import type { ApprovalAbility, RoleBaseLevel, RoleFeature } from 'schema-types/enum-values'

export const ROLE_FEATURE_ORDER: RoleFeature[] = ['BILLING_AND_PLANS', 'TEAM_AND_ACCESS']

export const ROLE_FEATURE_LABEL_KEY: Record<RoleFeature, string> = {
  BILLING_AND_PLANS: 'settings.roleFeature.billingAndPlans',
  TEAM_AND_ACCESS: 'settings.roleFeature.teamAndAccess',
}

export const APPROVAL_ABILITY_ORDER: ApprovalAbility[] = ['MANAGE_MEMBERS']

export const APPROVAL_ABILITY_LABEL_KEY: Record<ApprovalAbility, string> = {
  MANAGE_MEMBERS: 'settings.approvalAbility.manageMembers',
}

export const BASE_LEVEL_ORDER: RoleBaseLevel[] = ['ADMIN', 'MANAGER', 'STANDARD', 'RESTRICTED']

export const BASE_LEVEL_LABEL_KEY: Record<RoleBaseLevel, string> = {
  ADMIN: 'settings.baseLevel.admin',
  MANAGER: 'settings.baseLevel.manager',
  RESTRICTED: 'settings.baseLevel.restricted',
  STANDARD: 'settings.baseLevel.standard',
}
