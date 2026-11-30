import { zodResolver } from '@hookform/resolvers/zod'
import { FormError } from 'components/forms/FormError'
import { Checkbox } from 'components/ui/Checkbox'
import { Input } from 'components/ui/Input'
import { PasswordInput } from 'components/ui/PasswordInput'
import { ROUTE } from 'const/routes'
import { AuthFormHeader } from 'features/auth/components/AuthFormHeader'
import { AuthMark } from 'features/auth/components/AuthMark'
import { AuthSubmitButton } from 'features/auth/components/AuthSubmitButton'
import { AuthSwitchLink } from 'features/auth/components/AuthSwitchLink'
import { SignUpConfirmStep } from 'features/auth/components/SignUpConfirmStep'
import { SocialSignInButtons } from 'features/auth/components/SocialSignInButtons'
import { TermsConsentLabel } from 'features/auth/components/TermsConsentLabel'
import { useAuthEmailDraft } from 'features/auth/hooks/useAuthEmailDraft'
import { useSignUp } from 'features/auth/hooks/useSignUp'
import { continueAfterSignUpConfirmed } from 'features/auth/utils/continueAfterSignUpConfirmed'
import { type SignUpFormData, signUpSchema } from 'features/auth/utils/signUpSchema'
import { useRedirectIfSignedIn } from 'hooks/useRedirectIfSignedIn'
import { Mail } from 'lucide-react'
import { Providers } from 'providers/Providers'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import 'providers/i18n-config'

// WARNING: the code step must stay inline. `confirmSignUp`'s `autoSignIn` finds its pending state only when
// `signUp` ran in the same page load (amplify-js #10225); a hop to a separate page dead-ends at sign-in.
function SignUpFormInner() {
  const { t } = useTranslation()
  const { control, getValues, handleSubmit, setValue } = useForm<SignUpFormData>({
    defaultValues: { email: '', password: '', terms: false },
    resolver: zodResolver(signUpSchema),
  })
  const email = useWatch({ control, name: 'email' })

  const signUp = useSignUp()
  useRedirectIfSignedIn()
  useAuthEmailDraft({ email, onRestore: (value) => setValue('email', value) })

  if (signUp.pendingEmail) {
    return (
      <SignUpConfirmStep
        email={signUp.pendingEmail}
        onBack={signUp.restart}
        onConfirmed={(step) =>
          continueAfterSignUpConfirmed(step, {
            email: signUp.pendingEmail ?? '',
            password: getValues('password'),
          })
        }
      />
    )
  }

  return (
    <div className="animate-rise-in flex flex-col">
      <AuthFormHeader
        leading={<AuthMark />}
        subtitle={t('auth.signUp.welcomeSubtitle')}
        title={t('auth.signUp.welcomeTitle')}
      />
      <form className="mt-6 flex flex-col" noValidate onSubmit={handleSubmit(signUp.submit)}>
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
            autoComplete="new-password"
            control={control}
            hint={t('auth.common.passwordMin')}
            label={t('auth.common.password')}
            name="password"
            placeholder={t('auth.signIn.passwordPlaceholder')}
            variant="inset"
          />
        </div>
        <div className="text-label text-muted-foreground mt-3.5">
          <Checkbox control={control} label={<TermsConsentLabel />} name="terms" />
        </div>
        <FormError message={signUp.errorKey ? t(signUp.errorKey) : null} />
        <AuthSubmitButton loading={signUp.pending}>{t('auth.signUp.submit')}</AuthSubmitButton>
      </form>
      <SocialSignInButtons />
      <AuthSwitchLink
        href={ROUTE.SIGN_IN}
        label={t('auth.signUp.haveAccountAction')}
        prefix={t('auth.signUp.haveAccountPrefix')}
      />
    </div>
  )
}

export function SignUpForm() {
  return (
    <Providers>
      <SignUpFormInner />
    </Providers>
  )
}
