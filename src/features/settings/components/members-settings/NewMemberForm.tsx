import { zodResolver } from '@hookform/resolvers/zod'
import { backendErrorCodeOf } from 'api/backend-error'
import type { OrganizationRole } from 'api/organization-role-api'
import { PlusIcon } from 'components/icons/PlusIcon'
import { Button } from 'components/ui/Button'
import { DropdownSelect } from 'components/ui/DropdownSelect'
import { useInviteMember } from 'features/settings/hooks/useInviteMember'
import { type NewMemberFormData, newMemberSchema } from 'features/settings/utils/newMemberSchema'
import type { ReactNode } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

const INPUT_CLASS =
  'focus-ring w-full rounded-lg border border-border bg-card px-3 py-2 text-body placeholder:text-muted-foreground focus-visible:border-brand'

// Copy for the invitation refusals a person can act on; anything else gets the generic retry line.
const INVITE_ERROR_KEYS: Record<string, string> = {
  ARGUMENT_INVALID: 'settings.members.errors.emailInvalid',
  FULL_NAME_RESERVED: 'settings.members.errors.nameReserved',
  FULL_NAME_TOO_LONG: 'settings.members.errors.nameTooLong',
  ORGANIZATION_MEMBERSHIP_ALREADY_EXISTS: 'settings.members.errors.alreadyMember',
  ORGANIZATION_MEMBERSHIP_LIMIT_REACHED: 'settings.members.errors.limitReached',
  ORGANIZATION_ROLE_NOT_FOUND: 'settings.members.errors.roleNotFound',
  USER_ALREADY_IN_ORGANIZATION: 'settings.members.errors.emailInUse',
  USER_EMAIL_IN_USE: 'settings.members.errors.emailInUse',
}

function inviteErrorKey(error: unknown): string {
  return INVITE_ERROR_KEYS[backendErrorCodeOf(error) ?? ''] ?? 'settings.members.actionError'
}

interface NewMemberFormProps {
  roles: OrganizationRole[]
}

export function NewMemberForm({ roles }: NewMemberFormProps) {
  const { t } = useTranslation()
  const defaultRole = roles.find((role) => role.defaultRoleKey === 'MANAGER') ?? roles[0]

  const form = useForm<NewMemberFormData>({
    defaultValues: { email: '', fullName: '', roleId: defaultRole?.id ?? '' },
    mode: 'onTouched',
    resolver: zodResolver(newMemberSchema),
  })
  const { control, handleSubmit, reset } = form

  const create = useInviteMember({
    onSuccess: () => reset({ email: '', fullName: '', roleId: defaultRole?.id ?? '' }),
  })

  return (
    <form
      className="border-border bg-secondary/30 rounded-xl border p-4"
      noValidate
      onSubmit={handleSubmit((values) => create.mutate(values))}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <Controller
          control={control}
          name="fullName"
          render={({ field, fieldState }) => (
            <FieldLabel error={fieldState.error?.message} label={t('settings.members.fullName')}>
              <input
                {...field}
                aria-invalid={fieldState.invalid || undefined}
                autoComplete="off"
                className={INPUT_CLASS}
                placeholder={t('settings.members.fullNamePlaceholder')}
                required
                type="text"
              />
            </FieldLabel>
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <FieldLabel error={fieldState.error?.message} label={t('settings.members.emailLabel')}>
              <input
                {...field}
                aria-invalid={fieldState.invalid || undefined}
                autoComplete="off"
                className={INPUT_CLASS}
                placeholder={t('settings.members.emailPlaceholder')}
                required
                spellCheck={false}
                type="email"
              />
            </FieldLabel>
          )}
        />
        <Controller
          control={control}
          name="roleId"
          render={({ field, fieldState }) => (
            <FieldLabel error={fieldState.error?.message} label={t('settings.members.role')}>
              <DropdownSelect
                ariaLabel={t('settings.members.role')}
                onChange={field.onChange}
                options={roles.map((role) => ({ label: role.name, value: role.id }))}
                value={field.value}
              />
            </FieldLabel>
          )}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {create.isError ? (
          <p className="text-body-sm text-negative" role="alert">
            {t(inviteErrorKey(create.error))}
          </p>
        ) : create.isSuccess ? (
          <p className="text-body-sm text-positive" role="status">
            {t('settings.members.invitationSent', { email: create.variables?.email.trim() ?? '' })}
          </p>
        ) : (
          <p className="text-caption text-muted-foreground">{t('settings.members.inviteHint')}</p>
        )}
        <Button loading={create.isPending} size="sm" type="submit">
          <PlusIcon className="size-4" />
          {t('settings.members.create')}
        </Button>
      </div>
    </form>
  )
}

interface FieldLabelProps {
  children: ReactNode
  error?: string
  label: string
}

function FieldLabel({ children, error, label }: FieldLabelProps) {
  const { t } = useTranslation()
  return (
    <label className="flex min-w-0 flex-col gap-1 sm:flex-1">
      <span className="text-caption text-muted-foreground font-medium">{label}</span>
      {children}
      {error ? <span className="text-caption text-negative">{t(error)}</span> : null}
    </label>
  )
}
