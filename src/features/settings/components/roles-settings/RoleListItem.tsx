import type { OrganizationRole } from 'api/organization-role-api'
import { ChevronDownIcon } from 'components/icons/ChevronDownIcon'
import { BASE_LEVEL_LABEL_KEY } from 'features/settings/utils/roleLabelKeys'
import { useTranslation } from 'react-i18next'
import { cn } from 'utils/styles/cn'

interface RoleListItemProps {
  onSelect: () => void
  role: OrganizationRole
  selected: boolean
}

export function RoleListItem({ onSelect, role, selected }: RoleListItemProps) {
  const { t } = useTranslation()
  const baseLevel = role.baseLevel ?? 'STANDARD'
  const isSystemRole = role.defaultRoleKey !== null

  return (
    <button
      aria-current={selected ? 'true' : undefined}
      className={cn(
        'focus-ring flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors',
        selected ? 'border-brand bg-brand-soft' : 'border-border-strong hover:bg-secondary',
      )}
      onClick={onSelect}
      type="button"
    >
      <span className="min-w-0">
        <span className="text-body block truncate font-medium">{role.name}</span>
        <span className="text-caption text-muted-foreground block truncate">
          {t('settings.roles.summary', {
            base: t(BASE_LEVEL_LABEL_KEY[baseLevel]),
            count: role.memberCount,
          })}
        </span>
      </span>
      {isSystemRole ? (
        <span className="bg-secondary text-caption-sm text-muted-foreground shrink-0 rounded-full px-2 py-0.5">
          {t('settings.roles.system')}
        </span>
      ) : (
        <ChevronDownIcon className="text-muted-foreground size-3.5 shrink-0" />
      )}
    </button>
  )
}
