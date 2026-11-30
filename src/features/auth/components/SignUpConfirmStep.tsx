import { zodResolver } from '@hookform/resolvers/zod'
import { type ConfirmSignUpStep, resendSignUpCode } from 'api/auth-api'
import { authErrorCodeOf } from 'api/auth-error'
import { FormError } from 'components/forms/FormError'
import { OtpInput } from 'components/ui/InputOtp'
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { STORAGE_KEY } from 'const/storage-keys'
import { AuthFormHeader } from 'features/auth/components/AuthFormHeader'
import { AuthSubmitButton } from 'features/auth/components/AuthSubmitButton'
import { ResendCodeButton } from 'features/auth/components/ResendCodeButton'
import { useConfirmSignUp } from 'features/auth/hooks/useConfirmSignUp'
import { useResendCode } from 'features/auth/hooks/useResendCode'
import { type EmailCodeFormData, emailCodeSchema } from 'features/auth/utils/emailCodeSchema'
import { ArrowLeft, Lightbulb, MailCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Trans, useTranslation } from 'react-i18next'
import 'providers/i18n-config'

interface SignUpConfirmStepProps {
  email: string
  // Leaves the step, e.g. back to the form to fix a mistyped email. Hidden when absent.
  onBack?: () => void
  onConfirmed: (step: ConfirmSignUpStep) => void | Promise<void>
}

// The code step for a new account: the emailed 6-digit code, a resend with cooldown, and a fresh code when the
// entered one has expired. Rendered inline by the sign-up and sign-in forms; see the warning in SignUpForm.
export function SignUpConfirmStep({ email, onBack, onConfirmed }: SignUpConfirmStepProps) {
  const [errorKey, setErrorKey] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const { t } = useTranslation()
  const { control, handleSubmit, reset } = useForm<EmailCodeFormData>({
    defaultValues: { code: '' },
    resolver: zodResolver(emailCodeSchema),
  })

  const resendCode = useResendCode({
    lockoutKey: STORAGE_KEY.AUTH_LOCKOUT_OTP_RESEND,
    onSent: () => {
      setErrorKey(null)
      setNotice(t('auth.emailCode.freshCodeSent'))
    },
    send: () => resendSignUpCode(email),
  })

  const verifyMutation = useConfirmSignUp({
    email,
    onError: (error) => {
      const code = authErrorCodeOf(error)
      if (code === 'EXPIRED_CODE' && resendCode.secondsLeft === 0) {
        reset({ code: '' })
        resendCode.resend()
        return
      }
      setErrorKey(AUTH_ERROR_KEYS[code])
    },
    onSuccess: (step) => onConfirmed(step),
  })

  function handleVerify(data: EmailCodeFormData) {
    setErrorKey(null)
    setNotice(null)
    verifyMutation.mutate(data)
  }

  function handleResend() {
    setErrorKey(null)
    setNotice(null)
    resendCode.resend()
  }

  const shownErrorKey =
    errorKey ?? (resendCode.error ? AUTH_ERROR_KEYS[authErrorCodeOf(resendCode.error)] : null)

  return (
    <div className="animate-rise-in flex flex-col">
      <AuthFormHeader
        leading={
          <span
            aria-hidden="true"
            className="bg-brand-soft text-brand flex size-11 items-center justify-center rounded-full"
          >
            <MailCheck className="size-5" />
          </span>
        }
        subtitle={
          email ? (
            <Trans
              components={{ strong: <strong className="text-foreground font-semibold" /> }}
              i18nKey="auth.emailCode.subtitle"
              values={{ email }}
            />
          ) : (
            t('auth.emailCode.subtitleNoEmail')
          )
        }
        title={t('auth.emailCode.title')}
      />

      <form className="mt-6 flex flex-col" noValidate onSubmit={handleSubmit(handleVerify)}>
        <OtpInput
          control={control}
          label={t('auth.emailCode.code')}
          name="code"
          onComplete={handleSubmit(handleVerify)}
        />
        {notice ? (
          <p className="text-muted-foreground text-sm" role="status">
            {notice}
          </p>
        ) : null}
        <FormError message={shownErrorKey ? t(shownErrorKey) : null} />
        <AuthSubmitButton loading={verifyMutation.isPending}>
          {t('auth.emailCode.submit')}
        </AuthSubmitButton>
        <div className="mt-2 flex justify-center">
          <ResendCodeButton
            onResend={handleResend}
            pending={resendCode.pending}
            secondsLeft={resendCode.secondsLeft}
          />
        </div>
      </form>

      <p className="text-caption text-muted-foreground mt-4 flex items-center justify-center gap-1.5">
        <Lightbulb aria-hidden="true" className="size-3.5 shrink-0" />
        {t('auth.emailCode.spamHint')}
      </p>

      {onBack ? (
        <button
          className="focus-ring text-brand text-label mx-auto mt-6 flex items-center gap-1.5 rounded-sm font-medium hover:underline"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t('auth.emailCode.back')}
        </button>
      ) : null}
    </div>
  )
}
