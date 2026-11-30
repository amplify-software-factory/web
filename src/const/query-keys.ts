// Every key starts with its feature root, so `invalidateQueries({ queryKey: QUERY_KEY_ROOT.ORGANIZATION })` refreshes
// every read of the organization at once, and one key alone still targets one read.
export const QUERY_KEY_ROOT = {
  ORGANIZATION: ['organization'],
  USER: ['user'],
} as const

export const QUERY_KEY = {
  ACCOUNT_SUMMARY: ['user', 'account-summary'],
  NAV_IDENTITY: ['user', 'nav-identity'],
  NAV_ORGANIZATION: ['organization', 'nav'],
  ONBOARDING_ACCESS: ['organization', 'onboarding-access'],
  ONBOARDING_PROFILE: ['organization', 'onboarding-profile'],
  ORGANIZATION_AUTHORITY: ['organization', 'organization-authority'],
  // The shared `readOrganization` request behind every organization read on a page (`readOrganizationView`).
  ORGANIZATION_VIEW: ['organization', 'view'],
  SETTINGS_ACCESS: ['organization', 'settings-access'],
  SETTINGS_MEMBERS: ['organization', 'settings-members'],
  SETTINGS_NOTIFICATIONS: ['user', 'settings-notifications'],
  SETTINGS_PROFILE: ['user', 'settings-profile'],
  SETTINGS_ROLES: ['organization', 'settings-roles'],
  SETTINGS_SECURITY: ['user', 'settings-security'],
  SETTINGS_STATUS: ['organization', 'settings-status'],
  SIGNED_IN_USER_ID: ['user', 'signed-in-user-id'],
  // The shared `User` read behind the header identity and the settings account card (`getNavIdentity`).
  USER_NAV_RECORD: ['user', 'nav-record'],
  WORKSPACE_SETUP: ['organization', 'workspace-setup'],
} as const
