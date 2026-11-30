import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { signIn } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { SignInForm } from 'features/auth/components/SignInForm'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { i18next } from 'providers/i18n-config'
import { queryClient } from 'providers/query-client-config'
import { goToAfterSignIn } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  resendSignUpCode: vi.fn(),
  signIn: vi.fn(),
}))
vi.mock('features/auth/utils/completeSignIn', () => ({ completeSignIn: vi.fn() }))
vi.mock('hooks/useRedirectIfSignedIn', () => ({ useRedirectIfSignedIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToAfterSignIn: vi.fn(),
}))

const mockedSignIn = vi.mocked(signIn)
const mockedCompleteSignIn = vi.mocked(completeSignIn)
const mockedGoToAfterSignIn = vi.mocked(goToAfterSignIn)

function fillAndSubmit(password: string) {
  fireEvent.change(screen.getByLabelText(i18next.t('auth.signIn.emailLabel')), {
    target: { value: 'a@b.com' },
  })
  fireEvent.change(screen.getByLabelText(i18next.t('auth.common.password')), {
    target: { value: password },
  })
  fireEvent.click(screen.getByRole('button', { name: i18next.t('auth.signIn.submit') }))
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('SignInForm', () => {
  it('signs in and goes to the next page on success', async () => {
    mockedSignIn.mockResolvedValue('DONE')
    mockedCompleteSignIn.mockResolvedValue('user-id')

    render(<SignInForm />)
    fillAndSubmit('password1')

    await waitFor(() => expect(mockedGoToAfterSignIn).toHaveBeenCalled())
  })

  it('shows the error for its code and stays on the page', async () => {
    mockedSignIn.mockRejectedValue(new AuthError('INVALID_CREDENTIALS'))
    render(<SignInForm />)
    fillAndSubmit('wrong-password')
    await screen.findByText(i18next.t('auth.errors.invalidCredentials'))
    expect(mockedGoToAfterSignIn).not.toHaveBeenCalled()
  })
})
