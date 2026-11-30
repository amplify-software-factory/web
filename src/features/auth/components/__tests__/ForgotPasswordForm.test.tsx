import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { requestPasswordReset } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { ForgotPasswordForm } from 'features/auth/components/ForgotPasswordForm'
import { i18next } from 'providers/i18n-config'
import { queryClient } from 'providers/query-client-config'
import { goToPasswordReset } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  requestPasswordReset: vi.fn(),
}))
vi.mock('hooks/useRedirectIfSignedIn', () => ({ useRedirectIfSignedIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToPasswordReset: vi.fn(),
}))

const mockedRequestPasswordReset = vi.mocked(requestPasswordReset)

function submitEmail(address: string) {
  fireEvent.change(screen.getByLabelText(i18next.t('auth.common.email')), {
    target: { value: address },
  })
  fireEvent.click(screen.getByRole('button', { name: i18next.t('auth.forgotPassword.submit') }))
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('ForgotPasswordForm', () => {
  it('requests a code for the email and moves to the reset page with it', async () => {
    mockedRequestPasswordReset.mockResolvedValue()

    render(<ForgotPasswordForm />)
    submitEmail('a@b.com')

    await waitFor(() => expect(goToPasswordReset).toHaveBeenCalledWith('a@b.com'))
    expect(mockedRequestPasswordReset).toHaveBeenCalledWith('a@b.com')
  })

  it('shows the error for its code and stays on the page', async () => {
    mockedRequestPasswordReset.mockRejectedValue(new AuthError('INVALID_INPUT'))

    render(<ForgotPasswordForm />)
    submitEmail('a@b.com')

    await screen.findByText(i18next.t('auth.errors.invalidInput'))
    expect(goToPasswordReset).not.toHaveBeenCalled()
  })
})
