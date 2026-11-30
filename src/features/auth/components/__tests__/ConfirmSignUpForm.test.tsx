import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { confirmSignUp } from 'api/auth-api'
import { ConfirmSignUpForm } from 'features/auth/components/ConfirmSignUpForm'
import { completeSignIn } from 'features/auth/utils/completeSignIn'
import { i18next } from 'providers/i18n-config'
import { queryClient } from 'providers/query-client-config'
import { goToOnboarding } from 'services/navigation'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/auth-api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('api/auth-api')>()),
  confirmSignUp: vi.fn(),
  resendSignUpCode: vi.fn(),
}))
vi.mock('features/auth/utils/completeSignIn', () => ({ completeSignIn: vi.fn() }))
vi.mock('services/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('services/navigation')>()),
  goToOnboarding: vi.fn(),
}))

const mockedConfirmSignUp = vi.mocked(confirmSignUp)
const mockedCompleteSignIn = vi.mocked(completeSignIn)
const mockedGoToOnboarding = vi.mocked(goToOnboarding)

beforeEach(() => {
  vi.clearAllMocks()
  queryClient.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('ConfirmSignUpForm on /verify', () => {
  it('finishes sign-up and goes to onboarding on a confirmed code', async () => {
    mockedConfirmSignUp.mockResolvedValue('DONE')
    mockedCompleteSignIn.mockResolvedValue('user-id')

    render(<ConfirmSignUpForm />)
    fireEvent.change(screen.getByRole('textbox', { name: i18next.t('auth.emailCode.code') }), {
      target: { value: '123456' },
    })

    await waitFor(() => expect(mockedCompleteSignIn).toHaveBeenCalledWith())
    expect(mockedGoToOnboarding).toHaveBeenCalled()
  })
})
