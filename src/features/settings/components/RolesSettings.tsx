import { PlusIcon } from 'components/icons/PlusIcon'
import { Button } from 'components/ui/Button'
import { Skeleton } from 'components/ui/Skeleton'
import { RoleEditor } from 'features/settings/components/roles-settings/RoleEditor'
import { RoleListItem } from 'features/settings/components/roles-settings/RoleListItem'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { useCreateRole } from 'features/settings/hooks/useCreateRole'
import { useSettingsRoles } from 'features/settings/hooks/useSettingsRoles'
import 'providers/i18n-config'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function RolesSettings() {
  const { t } = useTranslation()
  const roles = useSettingsRoles()
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null)

  const create = useCreateRole({ onSuccess: setSelectedRoleId })

  if (roles.isPending) {
    return <RolesSettingsSkeleton />
  }

  if (roles.isError || !roles.data) {
    return (
      <SettingsLoadError message={t('settings.roles.loadError')} onRetry={() => roles.refetch()} />
    )
  }

  const roleList = roles.data
  const selectedRole = roleList.find((role) => role.id === selectedRoleId) ?? roleList[0]

  return (
    <div className="grid gap-5 md:grid-cols-[13rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-2">
        {roleList.length === 0 ? (
          <p className="text-body-sm text-muted-foreground">{t('settings.roles.empty')}</p>
        ) : null}
        {roleList.map((role) => (
          <RoleListItem
            key={role.id}
            onSelect={() => setSelectedRoleId(role.id)}
            role={role}
            selected={role.id === selectedRole?.id}
          />
        ))}
        <Button
          className="mt-1 w-full"
          loading={create.isPending}
          onClick={() => create.mutate()}
          type="button"
          variant="outline"
        >
          <PlusIcon className="size-4" />
          {t('settings.roles.newRole')}
        </Button>
        {create.isError ? <SettingsAlert>{t('settings.roles.actionError')}</SettingsAlert> : null}
      </div>

      {selectedRole ? <RoleEditor key={selectedRole.id} role={selectedRole} /> : null}
    </div>
  )
}

const ROLES_SKELETON_ROWS = ['admin', 'manager', 'marketing', 'legal', 'analyst', 'viewer']

function RolesSettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-2">
      {ROLES_SKELETON_ROWS.map((row) => (
        <Skeleton className="h-14 rounded-xl" key={row} />
      ))}
    </div>
  )
}
