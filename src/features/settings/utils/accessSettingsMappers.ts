import type { CallerRoleAccess } from 'api/organization-api'

export type SettingsAccess = CallerRoleAccess

export function settingsAccessFromBackend(access: CallerRoleAccess | null): SettingsAccess {
  return {
    approvalAbilities: access?.approvalAbilities ?? [],
    featureAccess: access?.featureAccess ?? [],
    roleName: access?.roleName ?? null,
  }
}
