import { zodResolver } from '@hookform/resolvers/zod'
import { FormError } from 'components/forms/FormError'
import { Input } from 'components/ui/Input'
import { PasswordInput } from 'components/ui/PasswordInput'
import { ROUTE } from 'const/routes'
import { AuthFormHeader } from 'features/auth/components/AuthFormHeader'
import { AuthMark } from 'features/auth/components/AuthMark'
import { AuthSubmitButton } from 'features/auth/components/AuthSubmitButton'
import { AuthSwitchLink } from 'features/auth/components/AuthSwitchLink'
import { SetNewPasswordStep } from 'features/auth/components/SetNewPasswordStep'
import { SignUpConfirmStep } from 'features/auth/components/SignUpConfirmStep'
import { SocialSignInButtons } from 'features/auth/components/SocialSignInButtons'
import { useAuthEmailDraft } from 'features/auth/hooks/useAuthEmailDraft'
import { useSignIn } from 'features/auth/hooks/useSignIn'
import { continueAfterSignUpConfirmed } from 'features/auth/utils/continueAfterSignUpConfirmed'
import { type SignInFormData, signInSchema } from 'features/auth/utils/signInSchema'
import { useRedirectIfSignedIn } from 'hooks/useRedirectIfSignedIn'
import { Mail } from 'lucide-react'
import { Providers } from 'providers/Providers'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { readSignInReason } from 'services/navigation'
import 'providers/i18n-config'

function SignInFormInner() {
  const { t } = useTranslation()
  const { control, getValues, handleSubmit, setValue } = useForm<SignInFormData>({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(signInSchema),
  })
  const email = useWatch({ control, name: 'email' })

  const signIn = useSignIn()
  useRedirectIfSignedIn()
  useAuthEmailDraft({ email, onRestore: (value) => setValue('email', value) })

  const awaiting = signIn.awaiting

  if (awaiting?.step === 'CONFIRM_SIGN_UP') {
    return (
      <SignUpConfirmStep
        email={awaiting.email}
        onConfirmed={(step) =>
          continueAfterSignUpConfirmed(step, {
            email: awaiting.email,
            password: getValues('password'),
          })
        }
      />
    )
  }

  if (awaiting?.step === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
    return (
      <SetNewPasswordStep
        errorKey={signIn.errorKey}
        onSubmit={signIn.submitNewPassword}
        pending={signIn.pending}
      />
    )
  }

  return (
    <div className="animate-rise-in flex flex-col">
      <AuthFormHeader
        leading={
          <div className="flex items-center gap-3">
            <AuthMark />
            <span className="bg-brand-soft text-brand text-caption-sm inline-flex w-fit items-center rounded-full px-2.5 py-1 font-semibold">
              {t('auth.signIn.statusBadge')}
            </span>
          </div>
        }
        subtitle={t('auth.signIn.welcomeSubtitle')}
        title={t('auth.signIn.welcomeTitle')}
      />
      {readSignInReason() === 'session-ended' ? (
        <p
          className="border-border bg-secondary text-body-sm mt-6 rounded-lg border px-3 py-2.5"
          role="status"
        >
          {t('auth.signIn.sessionEnded')}
        </p>
      ) : null}
      <form className="mt-6 flex flex-col" noValidate onSubmit={handleSubmit(signIn.submit)}>
        <div className="flex flex-col gap-3">
          <Input
            autoComplete="email"
            control={control}
            endIcon={<Mail />}
            label={t('auth.signIn.emailLabel')}
            name="email"
            placeholder={t('auth.signIn.emailPlaceholder')}
            type="email"
            variant="inset"
          />
          <PasswordInput
            autoComplete="current-password"
            control={control}
            label={t('auth.common.password')}
            name="password"
            placeholder={t('auth.signIn.passwordPlaceholder')}
            variant="inset"
          />
        </div>
        <div className="mt-3.5 flex justify-end">
          <a
            className="focus-ring text-brand text-label rounded-sm font-medium hover:underline"
            href={ROUTE.FORGOT_PASSWORD}
          >
            {t('auth.signIn.forgotLink')}
          </a>
        </div>
        <FormError message={signIn.errorKey ? t(signIn.errorKey) : null} />
        <AuthSubmitButton loading={signIn.pending}>{t('auth.signIn.submit')}</AuthSubmitButton>
      </form>
      <SocialSignInButtons />
      <AuthSwitchLink
        href={ROUTE.SIGN_UP}
        label={t('auth.signIn.createAccount')}
        prefix={t('auth.signIn.newHere')}
      />
    </div>
  )
}

export function SignInForm() {
  return (
    <Providers>
      <SignInFormInner />
    </Providers>
  )
}
