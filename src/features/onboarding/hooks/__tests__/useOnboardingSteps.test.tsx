import { QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook } from '@testing-library/react'
import type { OnboardingProfile } from 'api/organization-onboarding-api'
import { useOnboardingSteps } from 'features/onboarding/hooks/useOnboardingSteps'
import type { ReactNode } from 'react'
import { ONBOARDING_STEPS } from 'schema-types/enum-values'
import { createTestQueryClient } from 'test/renderWithProviders'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const save = vi.fn<(value: unknown) => Promise<void>>()

// Every step of the real list is replaced by one that saves through `save`, with `name` as its text field.
vi.mock('features/onboarding/utils/onboardingStepList', async () => {
  const { ONBOARDING_STEPS: steps } = await import('schema-types/enum-values')
  const createStep = () => ({
    icon: null,
    initialValue: {},
    labelKey: 'label',
    render: () => null,
    save: (value: unknown) => save(value),
    subtitleKey: 'subtitle',
    textFields: ['name'],
    titleKey: 'title',
    widthClass: '',
  })
  return { ONBOARDING_STEP_LIST: Object.fromEntries(steps.map((step) => [step, createStep])) }
})

const STEP = ONBOARDING_STEPS[0]
const PROFILE = { organizationId: 'org-1' } as OnboardingProfile

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={createTestQueryClient()}>{children}</QueryClientProvider>
}

function renderSteps() {
  return renderHook(() => useOnboardingSteps({ mode: 'setup', profile: PROFILE }), { wrapper })
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('useOnboardingSteps save queue', () => {
  it('reports a failed save from flush, then retries the same value and clears the error', async () => {
    save.mockRejectedValueOnce(new Error('network')).mockResolvedValue()
    const { result } = renderSteps()
    act(() => {
      result.current.schedule(STEP, { name: 'Acme' })
    })
    let firstFlush = true
    await act(async () => {
      firstFlush = await result.current.flush()
    })
    expect(firstFlush).toBe(false)
    expect(result.current.saveStatus).toBe('error')

    let secondFlush = false
    await act(async () => {
      secondFlush = await result.current.flush()
    })
    expect(secondFlush).toBe(true)
    expect(save).toHaveBeenCalledTimes(2)
    expect(save).toHaveBeenLastCalledWith({ name: 'Acme' })
    expect(result.current.saveStatus).toBe('idle')
  })

  it('sends a change only once the debounce for a text field has passed', async () => {
    vi.useFakeTimers()
    save.mockResolvedValue()
    const { result } = renderSteps()
    act(() => {
      result.current.schedule(STEP, { name: 'Acme GmbH' }, 'name')
    })
    await act(async () => {
      vi.advanceTimersByTime(499)
    })
    expect(save).not.toHaveBeenCalled()
    await act(async () => {
      vi.advanceTimersByTime(1)
    })
    await act(async () => {
      await result.current.flush()
    })
    expect(save).toHaveBeenCalledTimes(1)
    vi.useRealTimers()
  })
})
