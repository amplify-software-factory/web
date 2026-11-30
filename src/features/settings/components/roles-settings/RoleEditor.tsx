import type { OrganizationRole } from 'api/organization-role-api'
import { updateOrganizationRole } from 'api/organization-role-api'
import { TrashIcon } from 'components/icons/TrashIcon'
import { Button } from 'components/ui/Button'
import { CheckboxBase } from 'components/ui/Checkbox'
import { DropdownSelect } from 'components/ui/DropdownSelect'
import { SegmentedControl } from 'components/ui/SegmentedControl'
import { QUERY_KEY } from 'const/query-keys'
import {
  type RoleFormValues,
  toFormValues,
  toRoleWriteInput,
} from 'features/settings/components/roles-settings/roleFormValues'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { SettingsSaveBar } from 'features/settings/components/SettingsSaveBar'
import { useDeleteRole } from 'features/settings/hooks/useDeleteRole'
import { useSettingsSave } from 'features/settings/hooks/useSettingsSave'
import {
  APPROVAL_ABILITY_LABEL_KEY,
  APPROVAL_ABILITY_ORDER,
  BASE_LEVEL_LABEL_KEY,
  BASE_LEVEL_ORDER,
  ROLE_FEATURE_LABEL_KEY,
  ROLE_FEATURE_ORDER,
} from 'features/settings/utils/roleLabelKeys'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { RoleAccessLevel } from 'schema-types/enum-values'

const LEVEL_OPTION_LABEL_KEY: Record<RoleAccessLevel, string> = {
  EDIT: 'settings.roles.level.edit',
  NO_ACCESS: 'settings.roles.level.none',
  VIEW: 'settings.roles.level.view',
}

const LEVEL_OPTION_VALUES: RoleAccessLevel[] = ['NO_ACCESS', 'VIEW', 'EDIT']

interface RoleEditorProps {
  role: OrganizationRole
}

export function RoleEditor({ role }: RoleEditorProps) {
  const { t } = useTranslation()
  const isCustomRole = role.defaultRoleKey === null

  const form = useForm<RoleFormValues>({ defaultValues: toFormValues(role) })
  const { control, formState, handleSubmit, reset } = form
  const save = useSettingsSave(
    form,
    (values) => updateOrganizationRole(role.id, toRoleWriteInput(values)),
    QUERY_KEY.SETTINGS_ROLES,
  )

  const remove = useDeleteRole()

  const levelOptions = LEVEL_OPTION_VALUES.map((level) => ({
    label: t(LEVEL_OPTION_LABEL_KEY[level]),
    value: level,
  }))

  return (
    <form
      className="border-border flex min-w-0 flex-col gap-5 rounded-xl border p-4"
      noValidate
      onSubmit={handleSubmit((values) => save.mutate(values))}
    >
      {save.isError ? <SettingsAlert>{t('settings.roles.saveError')}</SettingsAlert> : null}
      {remove.isError ? <SettingsAlert>{t('settings.roles.actionError')}</SettingsAlert> : null}

      <div className="flex flex-wrap items-center gap-3">
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <input
              {...field}
              aria-label={t('settings.roles.name')}
              className="focus-ring rounded-control border-border-strong bg-card text-body focus-visible:border-brand h-10 w-56 max-w-full border px-3.5"
              type="text"
            />
          )}
        />
        <Controller
          control={control}
          name="baseLevel"
          render={({ field }) => (
            <DropdownSelect
              ariaLabel={t('settings.roles.baseLevelLabel')}
              onChange={field.onChange}
              options={BASE_LEVEL_ORDER.map((level) => ({
                label: t(BASE_LEVEL_LABEL_KEY[level]),
                value: level,
              }))}
              value={field.value}
            />
          )}
        />
        {isCustomRole ? (
          <Button
            className="ml-auto"
            loading={remove.isPending}
            onClick={() => remove.mutate(role.id)}
            size="sm"
            type="button"
            variant="outline"
          >
            <TrashIcon className="size-4" />
            {t('settings.roles.delete')}
          </Button>
        ) : null}
      </div>

      <section className="flex flex-col gap-2">
        <p className="text-muted-foreground text-overline font-semibold tracking-wide uppercase">
          {t('settings.roles.features')}
        </p>
        <ul className="flex flex-col">
          {ROLE_FEATURE_ORDER.map((feature) => {
            const labelId = `role-feature-${feature}`
            return (
              <li
                className="flex flex-wrap items-center justify-between gap-3 py-2.5"
                key={feature}
              >
                <span className="text-body" id={labelId}>
                  {t(ROLE_FEATURE_LABEL_KEY[feature])}
                </span>
                <Controller
                  control={control}
                  name={`features.${feature}` as const}
                  render={({ field }) => (
                    <SegmentedControl
                      className="w-auto"
                      labelledBy={labelId}
                      onChange={field.onChange}
                      options={levelOptions}
                      value={field.value}
                    />
                  )}
                />
              </li>
            )
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <p className="text-muted-foreground text-overline font-semibold tracking-wide uppercase">
          {t('settings.roles.approvals')}
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          {APPROVAL_ABILITY_ORDER.map((ability) => (
            <Controller
              control={control}
              key={ability}
              name={`approvals.${ability}` as const}
              render={({ field }) => (
                <label className="border-border-strong text-body has-data-[state=checked]:border-brand has-data-[state=checked]:bg-brand-soft has-data-[state=checked]:text-brand flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2 transition-colors">
                  <CheckboxBase
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                  />
                  <span>{t(APPROVAL_ABILITY_LABEL_KEY[ability])}</span>
                </label>
              )}
            />
          ))}
        </div>
      </section>

      {formState.isDirty ? (
        <SettingsSaveBar onDiscard={() => reset()} saving={save.isPending} />
      ) : null}
    </form>
  )
}
