import { zodResolver } from '@hookform/resolvers/zod'
import { FormError } from 'components/forms/FormError'
import { PasswordInput } from 'components/ui/PasswordInput'
import { AuthFormHeader } from 'features/auth/components/AuthFormHeader'
import { AuthMark } from 'features/auth/components/AuthMark'
import { AuthSubmitButton } from 'features/auth/components/AuthSubmitButton'
import {
  type SetNewPasswordFormData,
  setNewPasswordSchema,
} from 'features/auth/utils/setNewPasswordSchema'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

interface SetNewPasswordStepProps {
  errorKey: string | null
  onSubmit: (password: string) => void
  pending: boolean
}

// The step an invited member sees on their first sign-in: Cognito asks for a password of their own choosing.
export function SetNewPasswordStep({ errorKey, onSubmit, pending }: SetNewPasswordStepProps) {
  const { t } = useTranslation()
  const { control, handleSubmit } = useForm<SetNewPasswordFormData>({
    defaultValues: { password: '' },
    resolver: zodResolver(setNewPasswordSchema),
  })

  return (
    <div className="animate-rise-in flex flex-col">
      <AuthFormHeader
        leading={<AuthMark />}
        subtitle={t('auth.setNewPassword.subtitle')}
        title={t('auth.setNewPassword.title')}
      />
      <form
        className="mt-6 flex flex-col gap-4"
        noValidate
        onSubmit={handleSubmit((data) => onSubmit(data.password))}
      >
        <PasswordInput
          autoComplete="new-password"
          control={control}
          hint={t('auth.common.passwordMin')}
          label={t('auth.common.password')}
          name="password"
          variant="inset"
        />
        <FormError message={errorKey ? t(errorKey) : null} />
        <AuthSubmitButton loading={pending}>{t('auth.setNewPassword.submit')}</AuthSubmitButton>
      </form>
    </div>
  )
}
