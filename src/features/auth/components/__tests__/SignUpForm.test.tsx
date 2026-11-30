import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { confirmSignUp, resolveExistingAccount, signUp } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { SignUpForm } from 'features/auth/components/SignUpForm'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { i18next } from 'providers/i18n-config'
import { queryClient } from 'providers/query-client-config'
import { goToOnboarding } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  confirmSignUp: vi.fn(),
  resendSignUpCode: vi.fn(),
  resolveExistingAccount: vi.fn(),
  signUp: vi.fn(),
}))
vi.mock('features/auth/utils/completeSignIn', () => ({ completeSignIn: vi.fn() }))
vi.mock('hooks/useRedirectIfSignedIn', () => ({ useRedirectIfSignedIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToAfterSignIn: vi.fn(),
}))
vi.mock('services/navigation', () => ({ goToOnboarding: vi.fn() }))

const mockedSignUp = vi.mocked(signUp)
const mockedConfirmSignUp = vi.mocked(confirmSignUp)
const mockedResolveExistingAccount = vi.mocked(resolveExistingAccount)
const mockedCompleteSignIn = vi.mocked(completeSignIn)
const mockedGoToOnboarding = vi.mocked(goToOnboarding)

function fillAndSubmit() {
  fireEvent.change(screen.getByLabelText(i18next.t('auth.signIn.emailLabel')), {
    target: { value: 'a@b.com' },
  })
  fireEvent.change(screen.getByLabelText(i18next.t('auth.common.password')), {
    target: { value: 'password1' },
  })
  fireEvent.click(screen.getByText(i18next.t('auth.signUp.termsPrefix'), { exact: false }))
  fireEvent.click(screen.getByRole('button', { name: i18next.t('auth.signUp.submit') }))
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('SignUpForm', () => {
  it('moves a new account through the code step to onboarding', async () => {
    mockedSignUp.mockResolvedValue()
    mockedConfirmSignUp.mockResolvedValue('DONE')
    mockedCompleteSignIn.mockResolvedValue('user-id')

    render(<SignUpForm />)
    fillAndSubmit()

    const codeField = await screen.findByRole('textbox', {
      name: i18next.t('auth.emailCode.code'),
    })
    fireEvent.change(codeField, { target: { value: '123456' } })

    await waitFor(() => expect(mockedCompleteSignIn).toHaveBeenCalled())
    expect(mockedGoToOnboarding).toHaveBeenCalled()
  })

  it('reports a duplicate email when the password does not match the existing account', async () => {
    mockedSignUp.mockRejectedValue(new AuthError('DUPLICATE_EMAIL'))
    mockedResolveExistingAccount.mockResolvedValue('SIGN_IN_FAILED')

    render(<SignUpForm />)
    fillAndSubmit()

    await screen.findByText(i18next.t('auth.errors.duplicateEmail'))
  })
})
