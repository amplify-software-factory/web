import type { OrganizationMember } from 'api/organization-member-api'
import { Avatar } from 'components/actor/Avatar'
import { TrashIcon } from 'components/icons/TrashIcon'
import { Button, Spinner } from 'components/ui/Button'
import { DropdownSelect } from 'components/ui/DropdownSelect'
import { StatusBadge } from 'features/settings/components/members-settings/StatusBadge'
import type { RoleAssignmentFormValues } from 'features/settings/utils/roleAssignments'
import { type Control, Controller } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { cn } from 'utils/styles/cn'

interface MemberRowProps {
  busy: boolean
  control: Control<RoleAssignmentFormValues>
  member: OrganizationMember
  onRemove: () => void
  onResendInvitation: () => void
  onToggleSuspended: () => void
  ownRow: boolean
  removing: boolean
  resending: boolean
  roleChanged: boolean
  roleOptions: { label: string; value: string }[]
  suspending: boolean
}

export function MemberRow({
  busy,
  control,
  member,
  onRemove,
  onResendInvitation,
  onToggleSuspended,
  ownRow,
  removing,
  resending,
  roleChanged,
  roleOptions,
  suspending,
}: MemberRowProps) {
  const { t } = useTranslation()
  const suspended = member.membershipStatus === 'SUSPENDED'
  const invited = member.membershipStatus === 'INVITED'
  const owner = member.authority === 'OWNER'
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors',
        roleChanged ? 'border-warning/40 bg-warning-soft/40' : 'border-border',
      )}
    >
      <Avatar handle={member.fullName} imageUrl={member.imageUrl} size="ml" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-body truncate font-medium">{member.fullName}</span>
          {suspended ? <StatusBadge label={t('settings.members.suspended')} /> : null}
          {invited ? <StatusBadge label={t('settings.members.invited')} /> : null}
          {ownRow ? <StatusBadge label={t('settings.members.you')} /> : null}
        </div>
        <div className="text-caption text-muted-foreground truncate">{member.email}</div>
      </div>
      {/* The backend refuses acting on yourself (ORGANIZATION_SELF_PROTECTED), so your own row has no controls. */}
      {owner || ownRow ? (
        <span className="text-body-sm font-medium">
          {owner ? t('settings.members.owner') : member.roleName}
        </span>
      ) : (
        <>
          <Controller
            control={control}
            name={`roles.${member.userId}` as const}
            render={({ field }) => (
              <DropdownSelect
                ariaLabel={`${member.fullName} · ${t('settings.members.role')}`}
                onChange={field.onChange}
                options={roleOptions}
                value={field.value}
              />
            )}
          />
          {invited ? (
            <Button
              loading={resending}
              onClick={onResendInvitation}
              size="sm"
              type="button"
              variant="outline"
            >
              {t('settings.members.resendInvitation')}
            </Button>
          ) : null}
          <Button
            disabled={busy}
            loading={suspending}
            onClick={onToggleSuspended}
            size="sm"
            type="button"
            variant="outline"
          >
            {suspended ? t('settings.members.reactivate') : t('settings.members.suspend')}
          </Button>
          <button
            aria-label={t('settings.members.remove')}
            className="focus-ring text-muted-foreground hover:text-negative rounded-lg p-2 transition-colors"
            disabled={busy}
            onClick={onRemove}
            type="button"
          >
            {removing ? <Spinner className="size-4" /> : <TrashIcon className="size-4" />}
          </button>
        </>
      )}
    </div>
  )
}
