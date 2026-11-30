import type { OrganizationMember } from 'api/organization-member-api'
import { ConfirmDialog } from 'components/ui/ConfirmDialog'
import { useTranslation } from 'react-i18next'

interface SuspendMemberDialogProps {
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
  pending: boolean
  target: OrganizationMember | null
}

// Suspending and reactivating share one dialog; the copy follows the member's current status.
export function SuspendMemberDialog({
  onConfirm,
  onOpenChange,
  pending,
  target,
}: SuspendMemberDialogProps) {
  const { t } = useTranslation()
  const reactivating = target?.membershipStatus === 'SUSPENDED'
  return (
    <ConfirmDialog
      cancelLabel={t('common.cancel')}
      confirmLabel={reactivating ? t('settings.members.reactivate') : t('settings.members.suspend')}
      description={t(
        reactivating
          ? 'settings.members.reactivateConfirmDescription'
          : 'settings.members.suspendConfirmDescription',
        { name: target?.fullName ?? '' },
      )}
      onConfirm={onConfirm}
      onOpenChange={onOpenChange}
      open={target !== null}
      pending={pending}
      title={t(
        reactivating
          ? 'settings.members.reactivateConfirmTitle'
          : 'settings.members.suspendConfirmTitle',
        { name: target?.fullName ?? '' },
      )}
    />
  )
}

interface RemoveMemberDialogProps {
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
  pending: boolean
  target: OrganizationMember | null
}

export function RemoveMemberDialog({
  onConfirm,
  onOpenChange,
  pending,
  target,
}: RemoveMemberDialogProps) {
  const { t } = useTranslation()
  return (
    <ConfirmDialog
      cancelLabel={t('common.cancel')}
      confirmLabel={t('settings.members.removeConfirm')}
      description={t('settings.members.removeConfirmDescription', { name: target?.fullName ?? '' })}
      destructive
      onConfirm={onConfirm}
      onOpenChange={onOpenChange}
      open={target !== null}
      pending={pending}
      title={t('settings.members.removeConfirmTitle', { name: target?.fullName ?? '' })}
    />
  )
}
