import { zodResolver } from '@hookform/resolvers/zod'
import { authErrorCodeOf } from 'api/auth-error'
import { Button } from 'components/ui/Button'
import { PasswordInput } from 'components/ui/PasswordInput'
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { ROUTE } from 'const/routes'
import { SettingsAlert } from 'features/settings/components/SettingsAlert'
import { useChangePassword } from 'features/settings/hooks/useChangePassword'
import {
  type ChangePasswordFormData,
  changePasswordSchema,
} from 'features/settings/utils/changePasswordSchema'
import 'providers/i18n-config'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

const SECURITY_HREF = ROUTE.SETTINGS_SECURITY
// Rendered inside `SettingsShell`, so the providers and the auth guard come from the settings page.
export function ChangePasswordSettings() {
  const { t } = useTranslation()
  const { control, handleSubmit, reset } = useForm<ChangePasswordFormData>({
    defaultValues: { currentPassword: '', newPassword: '' },
    resolver: zodResolver(changePasswordSchema),
  })
  const changePassword = useChangePassword()
  const errorKey = changePassword.error
    ? AUTH_ERROR_KEYS[authErrorCodeOf(changePassword.error)]
    : null
  return (
    <form
      className="flex max-w-md flex-col gap-4"
      noValidate
      onSubmit={handleSubmit((data) => changePassword.mutate(data, { onSuccess: () => reset() }))}
    >
      {errorKey ? <SettingsAlert>{t(errorKey)}</SettingsAlert> : null}
      {changePassword.isSuccess ? (
        <p
          className="bg-positive-soft text-body-sm text-positive rounded-lg px-3 py-2.5"
          role="status"
        >
          {t('auth.changePassword.success')}
        </p>
      ) : null}
      <PasswordInput
        autoComplete="current-password"
        control={control}
        enterKeyHint="next"
        label={t('auth.changePassword.current')}
        name="currentPassword"
        required
      />
      <PasswordInput
        autoComplete="new-password"
        control={control}
        enterKeyHint="done"
        hint={t('auth.common.passwordMin')}
        label={t('auth.changePassword.newPassword')}
        name="newPassword"
        required
      />
      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <Button asChild size="sm" variant="ghost">
          <a href={SECURITY_HREF}>{t('common.cancel')}</a>
        </Button>
        <Button loading={changePassword.isPending} size="sm" type="submit">
          {t('auth.changePassword.submit')}
        </Button>
      </div>
    </form>
  )
}
