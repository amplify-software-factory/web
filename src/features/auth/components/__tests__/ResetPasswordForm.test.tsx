import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { confirmPasswordReset, requestPasswordReset, signIn } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { ROUTE } from 'const/routes'
import { ResetPasswordForm } from 'features/auth/components/ResetPasswordForm'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { i18next } from 'providers/i18n-config'
import { queryClient } from 'providers/query-client-config'
import { goToAfterSignIn, goToForgotPassword, goToSignIn } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  confirmPasswordReset: vi.fn(),
  requestPasswordReset: vi.fn(),
  signIn: vi.fn(),
}))
vi.mock('features/auth/utils/completeSignIn', () => ({ completeSignIn: vi.fn() }))
vi.mock('hooks/useRedirectIfSignedIn', () => ({ useRedirectIfSignedIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToAfterSignIn: vi.fn(),
  goToForgotPassword: vi.fn(),
  goToSignIn: vi.fn(),
}))

const mockedConfirmPasswordReset = vi.mocked(confirmPasswordReset)
const mockedSignIn = vi.mocked(signIn)

function openResetPage(search: string) {
  window.history.pushState({}, '', `${ROUTE.RESET_PASSWORD}${search}`)
}

function fillAndSubmit() {
  fireEvent.change(screen.getByRole('textbox', { name: i18next.t('auth.resetPassword.code') }), {
    target: { value: '123456' },
  })
  fireEvent.change(screen.getByLabelText(i18next.t('auth.resetPassword.newPassword')), {
    target: { value: 'password1' },
  })
  fireEvent.click(screen.getByRole('button', { name: i18next.t('auth.resetPassword.submit') }))
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
  localStorage.clear()
  openResetPage('?email=a%40b.com')
})

afterEach(() => {
  vi.restoreAllMocks()
  window.history.pushState({}, '', ROUTE.HOME)
})

describe('ResetPasswordForm', () => {
  it('resets the password, signs in and goes to the next page', async () => {
    mockedConfirmPasswordReset.mockResolvedValue()
    mockedSignIn.mockResolvedValue('DONE')
    vi.mocked(completeSignIn).mockResolvedValue('user-id')

    render(<ResetPasswordForm />)
    fillAndSubmit()

    await waitFor(() => expect(goToAfterSignIn).toHaveBeenCalled())
    expect(mockedConfirmPasswordReset).toHaveBeenCalledWith('a@b.com', '123456', 'password1')
    expect(mockedSignIn).toHaveBeenCalledWith('a@b.com', 'password1')
  })

  it('shows the error for a wrong code and does not sign in', async () => {
    mockedConfirmPasswordReset.mockRejectedValue(new AuthError('CODE_MISMATCH'))

    render(<ResetPasswordForm />)
    fillAndSubmit()

    await screen.findByText(i18next.t('auth.errors.codeMismatch'))
    expect(mockedSignIn).not.toHaveBeenCalled()
    expect(goToAfterSignIn).not.toHaveBeenCalled()
  })

  it('sends a visit with no email to the request form', async () => {
    openResetPage('')

    render(<ResetPasswordForm />)

    await waitFor(() => expect(goToForgotPassword).toHaveBeenCalled())
    expect(screen.queryByRole('textbox', { name: i18next.t('auth.resetPassword.code') })).toBeNull()
    expect(requestPasswordReset).not.toHaveBeenCalled()
    expect(goToSignIn).not.toHaveBeenCalled()
  })
})
