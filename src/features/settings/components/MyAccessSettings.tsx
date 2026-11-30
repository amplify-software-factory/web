import { Skeleton } from 'components/ui/Skeleton'
import { SettingsLoadError } from 'features/settings/components/SettingsLoadError'
import { useSettingsAccess } from 'features/settings/hooks/useSettingsAccess'
import {
  APPROVAL_ABILITY_LABEL_KEY,
  APPROVAL_ABILITY_ORDER,
  ROLE_FEATURE_LABEL_KEY,
  ROLE_FEATURE_ORDER,
} from 'features/settings/utils/roleLabelKeys'
import { useOrganizationAuthority } from 'hooks/useOrganizationAuthority'
import 'providers/i18n-config'
import { useTranslation } from 'react-i18next'
import type { RoleAccessLevel } from 'schema-types/enum-values'

export function MyAccessSettings() {
  const { t } = useTranslation()
  const access = useSettingsAccess()
  const authority = useOrganizationAuthority().data
  const canChangeRoles = authority === 'OWNER' || authority === 'ADMIN'

  if (access.isPending) {
    return <MyAccessSettingsSkeleton />
  }

  if (access.isError || !access.data) {
    return (
      <SettingsLoadError
        message={t('settings.myAccess.loadError')}
        onRetry={() => access.refetch()}
      />
    )
  }

  const { approvalAbilities, featureAccess, roleName } = access.data
  const visibleFeatures = ROLE_FEATURE_ORDER.flatMap((feature) => {
    const entry = featureAccess.find((item) => item.feature === feature)
    return entry && entry.level !== 'NO_ACCESS' ? [{ feature, level: entry.level }] : []
  })
  const grantedApprovals = APPROVAL_ABILITY_ORDER.filter((ability) =>
    approvalAbilities.includes(ability),
  )

  return (
    <div className="flex flex-col gap-6">
      {roleName ? (
        <p className="text-body-sm text-muted-foreground">
          {t(canChangeRoles ? 'settings.myAccess.roleAdmin' : 'settings.myAccess.role', {
            role: roleName,
          })}
        </p>
      ) : null}

      <ul className="grid gap-2 md:grid-cols-2">
        {visibleFeatures.map((item) => (
          <li
            className="border-border-strong flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
            key={item.feature}
          >
            <span className="text-body">{t(ROLE_FEATURE_LABEL_KEY[item.feature])}</span>
            <AccessLevelBadge level={item.level} />
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-3">
        <p className="text-muted-foreground text-overline font-semibold tracking-wide uppercase">
          {t('settings.myAccess.heading')}
        </p>
        {grantedApprovals.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {grantedApprovals.map((ability) => (
              <li
                className="bg-positive-soft text-caption-sm text-positive rounded-full px-3 py-1 font-medium"
                key={ability}
              >
                {t(APPROVAL_ABILITY_LABEL_KEY[ability])}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body-sm text-muted-foreground">{t('settings.myAccess.empty')}</p>
        )}
      </div>

      {canChangeRoles ? null : (
        <p className="text-caption text-muted-foreground">{t('settings.myAccess.askAdmin')}</p>
      )}
    </div>
  )
}

interface AccessLevelBadgeProps {
  level: RoleAccessLevel
}

function AccessLevelBadge({ level }: AccessLevelBadgeProps) {
  const { t } = useTranslation()
  const canEdit = level === 'EDIT'
  return (
    <span
      className={`text-caption-sm rounded-full px-2.5 py-0.5 font-medium ${
        canEdit ? 'bg-positive-soft text-positive' : 'bg-brand-soft text-brand-strong'
      }`}
    >
      {canEdit ? t('settings.roles.level.edit') : t('settings.roles.level.view')}
    </span>
  )
}

function MyAccessSettingsSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-3">
      <Skeleton className="h-4 w-64" />
      <div className="grid gap-2 md:grid-cols-2">
        <Skeleton className="h-12 rounded-xl" />
        <Skeleton className="h-12 rounded-xl" />
        <Skeleton className="h-12 rounded-xl" />
        <Skeleton className="h-12 rounded-xl" />
      </div>
    </div>
  )
}
