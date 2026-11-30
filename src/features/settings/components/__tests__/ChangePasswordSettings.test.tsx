import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { updatePassword } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { ChangePasswordSettings } from 'features/settings/components/ChangePasswordSettings'
import { i18next } from 'providers/i18n-config'
import { Providers } from 'providers/Providers'
import { queryClient } from 'providers/query-client-config'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  updatePassword: vi.fn(),
}))

const mockedUpdatePassword = vi.mocked(updatePassword)

function renderForm() {
  render(
    <Providers>
      <ChangePasswordSettings />
    </Providers>,
  )
}
function fillAndSubmit() {
  fireEvent.change(screen.getByLabelText(i18next.t('auth.changePassword.current')), {
    target: { value: 'old-password' },
  })
  fireEvent.change(screen.getByLabelText(i18next.t('auth.changePassword.newPassword')), {
    target: { value: 'new-password1' },
  })
  fireEvent.click(screen.getByRole('button', { name: i18next.t('auth.changePassword.submit') }))
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('ChangePasswordSettings', () => {
  it('changes the password and confirms it on screen', async () => {
    mockedUpdatePassword.mockResolvedValue()

    renderForm()
    fillAndSubmit()

    await screen.findByText(i18next.t('auth.changePassword.success'))
    expect(mockedUpdatePassword).toHaveBeenCalledWith('old-password', 'new-password1')
  })

  it('shows the error for a wrong current password and no success message', async () => {
    mockedUpdatePassword.mockRejectedValue(new AuthError('INCORRECT_CURRENT_PASSWORD'))

    renderForm()
    fillAndSubmit()

    await waitFor(() =>
      expect(screen.getByText(i18next.t('auth.errors.incorrectCurrentPassword'))).toBeTruthy(),
    )
    expect(screen.queryByText(i18next.t('auth.changePassword.success'))).toBeNull()
  })
  it('refuses a new password equal to the current one without calling Cognito', async () => {
    renderForm()
    for (const label of ['auth.changePassword.current', 'auth.changePassword.newPassword']) {
      fireEvent.change(screen.getByLabelText(i18next.t(label)), {
        target: { value: 'same-password1' },
      })
    }
    fireEvent.click(screen.getByRole('button', { name: i18next.t('auth.changePassword.submit') }))
    await screen.findByText(i18next.t('auth.changePassword.samePassword'))
    expect(mockedUpdatePassword).not.toHaveBeenCalled()
  })
})
