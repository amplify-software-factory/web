import { zodResolver } from '@hookform/resolvers/zod'
import { authErrorCodeOf } from 'api/auth-error'
import { FormError } from 'components/forms/FormError'
import { Input } from 'components/ui/Input'
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { ROUTE } from 'const/routes'
import { AuthFormHeader } from 'features/auth/components/AuthFormHeader'
import { AuthMark } from 'features/auth/components/AuthMark'
import { AuthSubmitButton } from 'features/auth/components/AuthSubmitButton'
import { useAuthEmailDraft } from 'features/auth/hooks/useAuthEmailDraft'
import { useRequestPasswordReset } from 'features/auth/hooks/useRequestPasswordReset'
import {
  type ForgotPasswordFormData,
  forgotPasswordSchema,
} from 'features/auth/utils/forgotPasswordSchema'
import { useRedirectIfSignedIn } from 'hooks/useRedirectIfSignedIn'
import { Mail } from 'lucide-react'
import { Providers } from 'providers/Providers'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { goToPasswordReset } from 'services/navigation'
import 'providers/i18n-config'

function ForgotPasswordFormInner() {
  const { t } = useTranslation()
  const { control, handleSubmit, setValue } = useForm<ForgotPasswordFormData>({
    defaultValues: { email: '' },
    resolver: zodResolver(forgotPasswordSchema),
  })
  const email = useWatch({ control, name: 'email' })

  const mutation = useRequestPasswordReset({
    onSuccess: (address) => goToPasswordReset(address),
  })

  useRedirectIfSignedIn()
  useAuthEmailDraft({ email, onRestore: (value) => setValue('email', value) })

  const errorKey = mutation.error ? AUTH_ERROR_KEYS[authErrorCodeOf(mutation.error)] : null

  return (
    <div className="animate-rise-in flex flex-col">
      <AuthFormHeader
        leading={<AuthMark />}
        subtitle={t('auth.forgotPassword.subtitle')}
        title={t('auth.forgotPassword.title')}
      />
      <form
        className="mt-6 flex flex-col"
        noValidate
        onSubmit={handleSubmit((data) => mutation.mutate(data))}
      >
        <Input
          autoComplete="email"
          control={control}
          endIcon={<Mail />}
          label={t('auth.common.email')}
          name="email"
          type="email"
          variant="inset"
        />
        <FormError message={errorKey ? t(errorKey) : null} />
        <AuthSubmitButton loading={mutation.isPending}>
          {t('auth.forgotPassword.submit')}
        </AuthSubmitButton>
      </form>
      <a
        className="focus-ring text-brand text-label mt-5 self-center rounded-sm font-medium hover:underline"
        href={ROUTE.SIGN_IN}
      >
        {t('auth.signIn.title')}
      </a>
    </div>
  )
}

export function ForgotPasswordForm() {
  return (
    <Providers>
      <ForgotPasswordFormInner />
    </Providers>
  )
}
