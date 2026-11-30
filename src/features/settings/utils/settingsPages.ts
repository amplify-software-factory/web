import { BellIcon } from 'components/icons/BellIcon'
import { CheckIcon } from 'components/icons/CheckIcon'
import { GridIcon } from 'components/icons/GridIcon'
import { LockIcon } from 'components/icons/LockIcon'
import { SettingsIcon } from 'components/icons/SettingsIcon'
import { TeamIcon } from 'components/icons/TeamIcon'
import { TrashIcon } from 'components/icons/TrashIcon'
import { ROUTE } from 'const/routes'
import { ChangePasswordSettings } from 'features/settings/components/ChangePasswordSettings'
import { DangerZoneSettings } from 'features/settings/components/DangerZoneSettings'
import { MembersSettings } from 'features/settings/components/MembersSettings'
import { MyAccessSettings } from 'features/settings/components/MyAccessSettings'
import { NotificationSettings } from 'features/settings/components/NotificationSettings'
import { ProfileSettings } from 'features/settings/components/ProfileSettings'
import { RolesSettings } from 'features/settings/components/RolesSettings'
import { SecuritySettings } from 'features/settings/components/SecuritySettings'
import { WorkspaceSetupSettings } from 'features/settings/components/WorkspaceSetupSettings'
import type { ComponentType } from 'react'
import type { OrganizationAuthority } from 'schema-types/enum-values'

type SettingsIconComponent = ComponentType<{ className?: string }>

export type SettingsNavGroupKey = 'myAccount' | 'organization'

export interface SettingsPage {
  content?: ComponentType
  descriptionKey?: string
  group: SettingsNavGroupKey | null
  href: string
  icon: SettingsIconComponent
  labelKey: string
  // Shown instead of descriptionKey (and under labelKey, not titleKey) to a plain member.
  memberDescriptionKey?: string
  minimumAuthority?: Exclude<OrganizationAuthority, 'MEMBER'>
  name: string
  // A sub-page with no nav row of its own highlights its parent's row.
  navHref?: string
  titleKey?: string
}

export const SETTINGS_PAGES: SettingsPage[] = [
  {
    content: ProfileSettings,
    descriptionKey: 'settings.descriptions.profile',
    group: 'myAccount',
    href: ROUTE.SETTINGS_PROFILE,
    icon: TeamIcon,
    labelKey: 'settings.pages.profile',
    name: 'Profile & preferences',
  },
  {
    content: NotificationSettings,
    descriptionKey: 'settings.descriptions.notifications',
    group: 'myAccount',
    href: ROUTE.SETTINGS_NOTIFICATIONS,
    icon: BellIcon,
    labelKey: 'settings.pages.notifications',
    name: 'Notifications',
  },
  {
    content: SecuritySettings,
    descriptionKey: 'settings.descriptions.security',
    group: 'myAccount',
    href: ROUTE.SETTINGS_SECURITY,
    icon: SettingsIcon,
    labelKey: 'settings.pages.security',
    name: 'Sign-in & security',
  },
  {
    content: ChangePasswordSettings,
    descriptionKey: 'settings.descriptions.changePassword',
    group: null,
    href: ROUTE.SETTINGS_PASSWORD,
    icon: LockIcon,
    labelKey: 'settings.pages.changePassword',
    name: 'Change password',
    navHref: ROUTE.SETTINGS_SECURITY,
  },
  {
    content: MyAccessSettings,
    group: 'myAccount',
    href: ROUTE.SETTINGS_MY_ACCESS,
    icon: CheckIcon,
    labelKey: 'settings.pages.myAccess',
    name: 'My access',
  },
  {
    content: RolesSettings,
    descriptionKey: 'settings.descriptions.roles',
    group: 'organization',
    href: ROUTE.SETTINGS_ROLES,
    icon: SettingsIcon,
    labelKey: 'settings.pages.roles',
    minimumAuthority: 'ADMIN',
    name: 'Roles & access levels',
  },
  {
    content: MembersSettings,
    descriptionKey: 'settings.descriptions.members',
    group: 'organization',
    href: ROUTE.SETTINGS_MEMBERS,
    icon: TeamIcon,
    labelKey: 'settings.pages.members',
    memberDescriptionKey: 'settings.descriptions.membersReadOnly',
    name: 'Team member accounts',
    titleKey: 'settings.pages.memberAccounts',
  },
  {
    content: WorkspaceSetupSettings,
    descriptionKey: 'settings.descriptions.workspaceSetup',
    group: 'organization',
    href: ROUTE.SETTINGS_WORKSPACE_SETUP,
    icon: GridIcon,
    labelKey: 'settings.pages.workspaceSetup',
    minimumAuthority: 'ADMIN',
    name: 'Workspace setup',
  },
  {
    content: DangerZoneSettings,
    descriptionKey: 'settings.descriptions.danger',
    group: 'organization',
    href: ROUTE.SETTINGS_DANGER_ZONE,
    icon: TrashIcon,
    labelKey: 'settings.pages.dangerZone',
    minimumAuthority: 'OWNER',
    name: 'Danger zone',
  },
]

export const SETTINGS_NAV_GROUPS: { key: SettingsNavGroupKey; labelKey: string }[] = [
  { key: 'myAccount', labelKey: 'settings.groups.myAccount' },
  { key: 'organization', labelKey: 'settings.groups.organization' },
]

export function findSettingsPage(href: string): SettingsPage | undefined {
  return SETTINGS_PAGES.find((page) => page.href === href)
}
const AUTHORITY_RANK: Record<OrganizationAuthority, number> = { ADMIN: 1, MEMBER: 0, OWNER: 2 }
export function canOpenSettingsPage(
  page: SettingsPage,
  authority: OrganizationAuthority | null | undefined,
): boolean {
  if (!page.minimumAuthority) {
    return true
  }
  return authority ? AUTHORITY_RANK[authority] >= AUTHORITY_RANK[page.minimumAuthority] : false
}
