import { Avatar } from 'components/actor/Avatar'
import { Skeleton } from 'components/ui/Skeleton'
import { MemberRolesForm } from 'features/settings/components/members-settings/MemberRolesForm'
import { NewMemberForm } from 'features/settings/components/members-settings/NewMemberForm'
import { StatusBadge } from 'features/settings/components/members-settings/StatusBadge'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { useSettingsMembers } from 'features/settings/hooks/useSettingsMembers'
import { useSettingsRoles } from 'features/settings/hooks/useSettingsRoles'
import { useSignedInUserId } from 'features/settings/hooks/useSignedInUserId'
import { useOrganizationAuthority } from 'hooks/useOrganizationAuthority'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'

export function MembersSettings() {
  const authority = useOrganizationAuthority()

  if (authority.isPending) {
    return <MembersSettingsSkeleton />
  }

  // A plain member only sees who is in the organization; the backend hides emails and removed members from them.
  return authority.data === 'OWNER' || authority.data === 'ADMIN' ? (
    <MembersAdmin />
  ) : (
    <MembersDirectory />
  )
}

function MembersDirectory() {
  const { t } = useTranslation()
  const members = useSettingsMembers()
  const signedInUserId = useSignedInUserId()

  if (members.isPending || signedInUserId.isPending) {
    return <MembersSettingsSkeleton />
  }

  if (members.isError || !members.data) {
    return (
      <SettingsLoadError
        message={t('settings.members.loadError')}
        onRetry={() => members.refetch()}
      />
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {members.data.map((member) => (
        <li
          className="border-border flex items-center gap-3 rounded-xl border px-3 py-2.5"
          key={member.userId}
        >
          <Avatar handle={member.fullName} imageUrl={member.imageUrl} size="ml" />
          <span className="text-body min-w-0 flex-1 truncate font-medium">{member.fullName}</span>
          {member.userId === signedInUserId.data ? (
            <StatusBadge label={t('settings.members.you')} />
          ) : null}
          <span className="text-body-sm text-muted-foreground">
            {member.authority === 'OWNER' ? t('settings.members.owner') : member.roleName}
          </span>
        </li>
      ))}
    </ul>
  )
}

function MembersAdmin() {
  const { t } = useTranslation()
  const members = useSettingsMembers()
  const roles = useSettingsRoles()
  const signedInUserId = useSignedInUserId()

  if (members.isPending || roles.isPending || signedInUserId.isPending) {
    return <MembersSettingsSkeleton />
  }

  if (members.isError || roles.isError || !members.data || !roles.data) {
    return (
      <SettingsLoadError
        message={t('settings.members.loadError')}
        onRetry={() => {
          void members.refetch()
          void roles.refetch()
        }}
      />
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <NewMemberForm roles={roles.data} />
      {/* Keyed by the member list: a new invitee needs a role field, and the form keeps its first defaults. */}
      <MemberRolesForm
        key={members.data.map((member) => member.userId).join()}
        members={members.data}
        roles={roles.data}
        signedInUserId={signedInUserId.data}
      />
    </div>
  )
}
const MEMBERS_SKELETON_ROWS = ['first', 'second', 'third', 'fourth']

function MembersSettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-2">
      {MEMBERS_SKELETON_ROWS.map((row) => (
        <Skeleton className="h-14 rounded-xl" key={row} />
      ))}
    </div>
  )
}
