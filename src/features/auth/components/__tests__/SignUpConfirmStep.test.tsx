import { QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { confirmSignUp, resendSignUpCode } from 'api/auth-api'
import { AuthError } from 'api/auth-error'
import { SignUpConfirmStep } from 'features/auth/components/SignUpConfirmStep'
import { i18next } from 'providers/i18n-config'
import { queryClient } from 'providers/query-client-config'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  confirmSignUp: vi.fn(),
  resendSignUpCode: vi.fn(),
}))

const mockedConfirmSignUp = vi.mocked(confirmSignUp)
const mockedResendSignUpCode = vi.mocked(resendSignUpCode)

function renderStep() {
  return render(
    <QueryClientProvider client={queryClient}>
      <SignUpConfirmStep email="user@example.com" onConfirmed={vi.fn()} />
    </QueryClientProvider>,
  )
}

function enterCode(value: string) {
  fireEvent.change(screen.getByRole('textbox', { name: i18next.t('auth.emailCode.code') }), {
    target: { value },
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('SignUpConfirmStep when the code has expired', () => {
  it('sends a fresh code and shows the notice instead of the expiry error', async () => {
    mockedConfirmSignUp.mockRejectedValue(new AuthError('EXPIRED_CODE'))
    mockedResendSignUpCode.mockResolvedValue()

    renderStep()
    enterCode('123456')

    await waitFor(() => expect(mockedResendSignUpCode).toHaveBeenCalledWith('user@example.com'))
    await screen.findByText(i18next.t('auth.emailCode.freshCodeSent'))
    expect(screen.queryByText(i18next.t('auth.errors.expiredCode'))).toBeNull()
  })

  it('shows a wrong-code error without resending', async () => {
    mockedConfirmSignUp.mockRejectedValue(new AuthError('CODE_MISMATCH'))

    renderStep()
    enterCode('123456')

    await screen.findByText(i18next.t('auth.errors.codeMismatch'))
    expect(mockedResendSignUpCode).not.toHaveBeenCalled()
  })
})
