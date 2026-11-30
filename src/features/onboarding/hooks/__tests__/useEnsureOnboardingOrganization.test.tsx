import { QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { BackendError } from 'api/backend-error'
import { createOnboardingOrganization } from 'api/organization-onboarding-api'
import { useEnsureOnboardingOrganization } from 'features/onboarding/hooks/useEnsureOnboardingOrganization'
import type { ReactNode } from 'react'
import { createTestQueryClient } from 'test/renderWithProviders'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('api/organization-onboarding-api', () => ({ createOnboardingOrganization: vi.fn() }))

const mockedCreate = vi.mocked(createOnboardingOrganization)

function wrapper({ children }: { children: ReactNode }) {
  const client = createTestQueryClient()
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('useEnsureOnboardingOrganization', () => {
  it('does nothing while the caller already has an organization', () => {
    renderHook(() => useEnsureOnboardingOrganization(false), { wrapper })
    expect(mockedCreate).not.toHaveBeenCalled()
  })
  it('creates the organization once, with no name', async () => {
    mockedCreate.mockResolvedValue('org-new')
    const { rerender } = renderHook(() => useEnsureOnboardingOrganization(true), { wrapper })
    rerender()
    await waitFor(() => expect(mockedCreate).toHaveBeenCalledTimes(1))
    expect(mockedCreate).toHaveBeenCalledWith()
  })
  it('reports a failure and retries on request', async () => {
    mockedCreate.mockRejectedValueOnce(new BackendError('createOrganization failed', 'INTERNAL'))
    const { result } = renderHook(() => useEnsureOnboardingOrganization(true), { wrapper })
    await waitFor(() => expect(result.current.failed).toBe(true))
    mockedCreate.mockResolvedValue('org-new')
    result.current.retry()
    await waitFor(() => expect(result.current.failed).toBe(false))
    expect(mockedCreate).toHaveBeenCalledTimes(2)
  })
})
