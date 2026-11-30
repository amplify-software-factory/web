import { SignUpConfirmStep } from 'features/auth/components/SignUpConfirmStep'
import { continueAfterSignUpConfirmed } from 'features/auth/utils/continueAfterSignUpConfirmed'
import { Providers } from 'providers/Providers'
import { useState } from 'react'
import { readEmailQueryParam } from 'services/navigation'
import 'providers/i18n-config'

// The `/verify` page: confirming an account whose sign-up ran in an earlier page load, so the email comes from
// the URL. The same-load case stays inline in the sign-up form; see the warning in SignUpForm.
function ConfirmSignUpFormInner() {
  const [email] = useState(readEmailQueryParam)

  return <SignUpConfirmStep email={email} onConfirmed={continueAfterSignUpConfirmed} />
}

export function ConfirmSignUpForm() {
  return (
    <Providers>
      <ConfirmSignUpFormInner />
    </Providers>
  )
}
