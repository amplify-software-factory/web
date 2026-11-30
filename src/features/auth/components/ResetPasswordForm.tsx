import { zodResolver } from '@hookform/resolvers/zod'
import { requestPasswordReset } from 'api/auth-api'
import { authErrorCodeOf } from 'api/auth-error'
import { FormError } from 'components/forms/FormError'
import { OtpInput } from 'components/ui/InputOtp'
import { PasswordInput } from 'components/ui/PasswordInput'
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { ROUTE } from 'const/routes'
import { STORAGE_KEY } from 'const/storage-keys'
import { AuthFormHeader } from 'features/auth/components/AuthFormHeader'
import { AuthMark } from 'features/auth/components/AuthMark'
import { AuthSubmitButton } from 'features/auth/components/AuthSubmitButton'
import { ResendCodeButton } from 'features/auth/components/ResendCodeButton'
import { useConfirmPasswordReset } from 'features/auth/hooks/useConfirmPasswordReset'
import { useResendCode } from 'features/auth/hooks/useResendCode'
import {
  type ResetPasswordFormData,
  resetPasswordSchema,
} from 'features/auth/utils/resetPasswordSchema'
import { useRedirectIfSignedIn } from 'hooks/useRedirectIfSignedIn'
import { Loader2 } from 'lucide-react'
import { Providers } from 'providers/Providers'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import {
  goToAfterSignIn,
  goToForgotPassword,
  goToSignIn,
  readEmailQueryParam,
} from 'services/navigation'
import 'providers/i18n-config'

function ResetPasswordFormInner() {
  const [email] = useState(readEmailQueryParam)
  const [signingIn, setSigningIn] = useState(false)
  const { t } = useTranslation()
  const { control, handleSubmit } = useForm<ResetPasswordFormData>({
    defaultValues: { code: '', password: '' },
    resolver: zodResolver(resetPasswordSchema),
  })

  const resetMutation = useConfirmPasswordReset({
    email,
    onError: () => setSigningIn(false),
    onSigningIn: () => setSigningIn(true),
    onSuccess: (signedIn) => (signedIn ? goToAfterSignIn() : goToSignIn()),
  })

  const resendCode = useResendCode({
    lockoutKey: STORAGE_KEY.AUTH_LOCKOUT_RESET_RESEND,
    send: () => requestPasswordReset(email),
  })
  useRedirectIfSignedIn()

  // A direct visit has no email to reset for, so the person starts from the request form.
  useEffect(() => {
    if (!email) {
      goToForgotPassword()
    }
  }, [email])

  if (!email) {
    return null
  }

  if (signingIn && !resetMutation.error) {
    return (
      <p className="text-body-sm text-muted-foreground flex items-center justify-center gap-2 py-4">
        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        {t('auth.resetPassword.signingIn')}
      </p>
    )
  }

  const failure = resetMutation.error ?? resendCode.error
  const errorKey = failure ? AUTH_ERROR_KEYS[authErrorCodeOf(failure)] : null

  return (
    <div className="animate-rise-in flex flex-col">
      <AuthFormHeader
        leading={<AuthMark />}
        subtitle={t('auth.resetPassword.subtitle')}
        title={t('auth.resetPassword.title')}
      />
      {/* Never says whether the account exists; it only lets a typo show, since the address is on screen. */}
      <p className="text-body-sm text-muted-foreground mt-4" role="status">
        {t('auth.resetPassword.sentNotice', { email })}
      </p>
      <form
        className="mt-6 flex flex-col gap-4"
        noValidate
        onSubmit={handleSubmit((data) => resetMutation.mutate(data))}
      >
        <OtpInput control={control} label={t('auth.resetPassword.code')} name="code" />
        <PasswordInput
          autoComplete="new-password"
          control={control}
          hint={t('auth.common.passwordMin')}
          label={t('auth.resetPassword.newPassword')}
          name="password"
          variant="inset"
        />
        <FormError message={errorKey ? t(errorKey) : null} />
        <AuthSubmitButton loading={resetMutation.isPending}>
          {t('auth.resetPassword.submit')}
        </AuthSubmitButton>
        <div className="flex flex-col items-center gap-3">
          <ResendCodeButton
            onResend={resendCode.resend}
            pending={resendCode.pending}
            secondsLeft={resendCode.secondsLeft}
          />
          <a
            className="focus-ring text-brand text-label rounded-sm font-medium hover:underline"
            href={ROUTE.FORGOT_PASSWORD}
          >
            {t('auth.resetPassword.wrongEmail')}
          </a>
        </div>
      </form>
    </div>
  )
}

export function ResetPasswordForm() {
  return (
    <Providers>
      <ResetPasswordFormInner />
    </Providers>
  )
}
