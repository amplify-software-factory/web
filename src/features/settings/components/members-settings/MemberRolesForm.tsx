import type { OrganizationMember } from 'api/organization-member-api'
import type { OrganizationRole } from 'api/organization-role-api'
import {
  RemoveMemberDialog,
  SuspendMemberDialog,
} from 'features/settings/components/members-settings/MemberDialogs'
import { MemberRow } from 'features/settings/components/members-settings/MemberRow'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsSaveBar } from 'features/settings/components/SettingsSaveBar'
import { useDeleteMember } from 'features/settings/hooks/useDeleteMember'
import { useResendInvitation } from 'features/settings/hooks/useResendInvitation'
import { useSuspendMember } from 'features/settings/hooks/useSuspendMember'
import { useUpdateMemberRole } from 'features/settings/hooks/useUpdateMemberRole'
import {
  type RoleAssignmentFormValues,
  toRoleAssignments,
} from 'features/settings/utils/roleAssignments'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

interface MemberRolesFormProps {
  members: OrganizationMember[]
  roles: OrganizationRole[]
  signedInUserId: string | undefined
}

export function MemberRolesForm({ members, roles, signedInUserId }: MemberRolesFormProps) {
  const { t } = useTranslation()
  const roleOptions = roles.map((role) => ({ label: role.name, value: role.id }))

  const form = useForm<RoleAssignmentFormValues>({ defaultValues: toRoleAssignments(members) })
  const { control, formState, handleSubmit, reset } = form

  const [removalTarget, setRemovalTarget] = useState<OrganizationMember | null>(null)
  const [suspendTarget, setSuspendTarget] = useState<OrganizationMember | null>(null)

  const saveRoles = useUpdateMemberRole(members, roles)
  const setSuspended = useSuspendMember()
  const removeMember = useDeleteMember()
  const resendInvitation = useResendInvitation()
  const resentTo = resendInvitation.isSuccess
    ? members.find((member) => member.userId === resendInvitation.variables)
    : undefined

  return (
    <form
      className="flex flex-col gap-2"
      noValidate
      onSubmit={handleSubmit((values) =>
        saveRoles.mutate(values, {
          onError: () => reset(toRoleAssignments(members)),
          onSuccess: (_data, saved) => reset(saved),
        }),
      )}
    >
      {saveRoles.isError ? <SettingsAlert>{t('settings.members.saveError')}</SettingsAlert> : null}
      {setSuspended.isError || removeMember.isError || resendInvitation.isError ? (
        <SettingsAlert>{t('settings.members.actionError')}</SettingsAlert>
      ) : null}
      {resentTo ? (
        <p className="text-body-sm text-positive" role="status">
          {t('settings.members.invitationResent', { email: resentTo.email ?? resentTo.fullName })}
        </p>
      ) : null}

      {members.map((member) => (
        <MemberRow
          busy={setSuspended.isPending || removeMember.isPending}
          control={control}
          key={member.userId}
          member={member}
          onRemove={() => setRemovalTarget(member)}
          onResendInvitation={() => resendInvitation.mutate(member.userId)}
          onToggleSuspended={() => {
            setSuspended.reset()
            setSuspendTarget(member)
          }}
          ownRow={member.userId === signedInUserId}
          removing={removeMember.isPending && removeMember.variables === member.userId}
          resending={resendInvitation.isPending && resendInvitation.variables === member.userId}
          roleChanged={Boolean(formState.dirtyFields.roles?.[member.userId])}
          roleOptions={roleOptions}
          suspending={setSuspended.isPending && setSuspended.variables?.userId === member.userId}
        />
      ))}

      {formState.isDirty ? (
        <SettingsSaveBar
          onDiscard={() => reset()}
          saveLabel={t('settings.members.saveRoles')}
          saving={saveRoles.isPending}
        />
      ) : null}

      <SuspendMemberDialog
        onConfirm={() => {
          if (suspendTarget) {
            setSuspended.mutate(
              {
                suspended: suspendTarget.membershipStatus !== 'SUSPENDED',
                userId: suspendTarget.userId,
              },
              { onSettled: () => setSuspendTarget(null) },
            )
          }
        }}
        onOpenChange={(open) => {
          if (!open && !setSuspended.isPending) {
            setSuspendTarget(null)
          }
        }}
        pending={setSuspended.isPending}
        target={suspendTarget}
      />

      <RemoveMemberDialog
        onConfirm={() => {
          if (removalTarget) {
            removeMember.mutate(removalTarget.userId, {
              onSettled: () => setRemovalTarget(null),
            })
          }
        }}
        onOpenChange={(open) => {
          if (!open && !removeMember.isPending) {
            setRemovalTarget(null)
          }
        }}
        pending={removeMember.isPending}
        target={removalTarget}
      />
    </form>
  )
}
