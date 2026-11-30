import { useQueryClient } from '@tanstack/react-query'
import type { OnboardingProfile } from 'api/organization-onboarding-api'
import type { OnboardingMode } from 'features/onboarding/utils/onboardingAccess'
import type { OnboardingStepDefinition } from 'features/onboarding/utils/onboardingStepDefinition'
import { ONBOARDING_STEP_LIST } from 'features/onboarding/utils/onboardingStepList'
import { useState } from 'react'
import { ONBOARDING_STEPS, type OnboardingStep } from 'schema-types/enum-values'
import { createSaveQueue, type SaveStatus } from 'utils/async/createSaveQueue'

// Text is saved after a short pause in typing; choices are saved as they are made.
const TEXT_SAVE_DELAY_MS = 500

interface UseOnboardingStepsOptions {
  mode: OnboardingMode
  profile: OnboardingProfile
}

// The steps of one visit and their saves. The queue runs saves one at a time; a failed save keeps what the user typed
// and shows a retry.
export function useOnboardingSteps({ mode, profile }: UseOnboardingStepsOptions) {
  const queryClient = useQueryClient()
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const [saveErrorKey, setSaveErrorKey] = useState<string | null>(null)
  const [steps] = useState(
    () =>
      Object.fromEntries(
        ONBOARDING_STEPS.map((step) => [
          step,
          ONBOARDING_STEP_LIST[step]({ mode, profile, queryClient, setSaveErrorKey }),
        ]),
      ) as Record<OnboardingStep, OnboardingStepDefinition>,
  )
  const [queue] = useState(() =>
    createSaveQueue<OnboardingStep, unknown>({
      onStatusChange: setSaveStatus,
      save: async (step, value) => {
        await steps[step].save?.(value)
      },
    }),
  )
  return {
    flush: () => queue.flush(),
    retry: () => {
      void queue.flush()
    },
    // The step's own message for the failed save, when it has one.
    saveErrorKey,
    saveStatus,
    schedule(step: OnboardingStep, value: unknown, changedField?: string) {
      const { save, textFields } = steps[step]
      if (!save) {
        return
      }
      const typing = changedField !== undefined && textFields?.includes(changedField)
      queue.schedule(step, value, typing ? TEXT_SAVE_DELAY_MS : 0)
    },
    steps,
  }
}
