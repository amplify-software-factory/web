import { TrashIcon } from 'components/icons/TrashIcon'
import { Button } from 'components/ui/Button'
import { ConfirmDialog } from 'components/ui/ConfirmDialog'
import { Skeleton } from 'components/ui/Skeleton'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { useDeleteOrganization } from 'features/settings/hooks/useDeleteOrganization'
import { useSettingsStatus } from 'features/settings/hooks/useSettingsStatus'
import { useUpdateOrganizationStatus } from 'features/settings/hooks/useUpdateOrganizationStatus'
import { useOrganizationAuthority } from 'hooks/useOrganizationAuthority'
import 'providers/i18n-config'
import { useSignOut } from 'hooks/useSignOut'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { OrganizationStatus } from 'schema-types/enum-values'

type PendingConfirmation = 'deactivate' | 'delete' | null

export function DangerZoneSettings() {
  const { t } = useTranslation()
  const authority = useOrganizationAuthority()
  const status = useSettingsStatus()

  if (authority.isPending || status.isPending) {
    return <DangerZoneSettingsSkeleton />
  }

  if (authority.isError || status.isError) {
    return (
      <SettingsLoadError
        message={t('settings.danger.loadError')}
        onRetry={() => {
          void authority.refetch()
          void status.refetch()
        }}
      />
    )
  }

  if (authority.data !== 'OWNER') {
    return <p className="text-body-sm text-muted-foreground">{t('settings.danger.ownerOnly')}</p>
  }

  return <DangerZoneActions status={status.data ?? null} />
}

interface DangerZoneActionsProps {
  status: OrganizationStatus | null
}

function DangerZoneActions({ status }: DangerZoneActionsProps) {
  const { t } = useTranslation()
  const [confirmation, setConfirmation] = useState<PendingConfirmation>(null)
  const deactivated = status === 'DEACTIVATED'

  const setActive = useUpdateOrganizationStatus({ onSuccess: () => setConfirmation(null) })

  const signOut = useSignOut()
  // The deleted organization leaves the owner with nothing to show, so they are signed out at once.
  const remove = useDeleteOrganization({ onSuccess: () => signOut.mutate() })

  const closeConfirmation = (open: boolean) => {
    if (!open) {
      setConfirmation(null)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {setActive.isError || remove.isError ? (
        <SettingsAlert>{t('settings.danger.actionError')}</SettingsAlert>
      ) : null}

      <div className="border-negative/40 bg-negative-soft/40 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3">
        <div className="min-w-0">
          <p className="text-body font-medium">{t('settings.danger.deactivateTitle')}</p>
          <p className="text-caption text-muted-foreground">
            {t('settings.danger.deactivateHint')}
          </p>
        </div>
        {deactivated ? (
          <Button
            loading={setActive.isPending}
            onClick={() => setActive.mutate(true)}
            size="sm"
            type="button"
            variant="outline"
          >
            {t('settings.danger.reactivate')}
          </Button>
        ) : (
          <Button
            onClick={() => setConfirmation('deactivate')}
            size="sm"
            type="button"
            variant="outline"
          >
            {t('settings.danger.deactivate')}
          </Button>
        )}
      </div>

      <div className="border-negative/40 bg-negative-soft/40 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3">
        <div className="min-w-0">
          <p className="text-body font-medium">{t('settings.danger.deleteTitle')}</p>
          <p className="text-caption text-muted-foreground">{t('settings.danger.deleteHint')}</p>
        </div>
        <Button
          onClick={() => setConfirmation('delete')}
          size="sm"
          type="button"
          variant="destructive"
        >
          <TrashIcon className="size-4" />
          {t('settings.danger.delete')}
        </Button>
      </div>

      <ConfirmDialog
        cancelLabel={t('settings.danger.cancel')}
        confirmLabel={t('settings.danger.deactivate')}
        description={t('settings.danger.deactivateDescription')}
        onConfirm={() => setActive.mutate(false)}
        onOpenChange={closeConfirmation}
        open={confirmation === 'deactivate'}
        pending={setActive.isPending}
        title={t('settings.danger.deactivateConfirmTitle')}
      />

      <ConfirmDialog
        cancelLabel={t('settings.danger.cancel')}
        confirmLabel={t('settings.danger.deleteConfirm')}
        description={t('settings.danger.deleteDescription')}
        destructive
        onConfirm={() => remove.mutate()}
        onOpenChange={closeConfirmation}
        open={confirmation === 'delete'}
        pending={remove.isPending || !signOut.isIdle}
        title={t('settings.danger.deleteConfirmTitle')}
      />
    </div>
  )
}

function DangerZoneSettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-3">
      <Skeleton className="h-16 rounded-xl" />
      <Skeleton className="h-16 rounded-xl" />
    </div>
  )
}
