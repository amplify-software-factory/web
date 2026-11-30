// @vitest-environment node
import { resolveStartStep } from 'features/onboarding/utils/resolveStartStep'
import { ONBOARDING_STEPS } from 'schema-types/enum-values'
import { describe, expect, it } from 'vitest'

const FIRST_STEP = ONBOARDING_STEPS[0]
const LAST_STEP = ONBOARDING_STEPS[ONBOARDING_STEPS.length - 1]

describe('resolveStartStep', () => {
  it('reopens an unfinished or skipped onboarding on the furthest step', () => {
    expect(resolveStartStep({ furthestStep: LAST_STEP, status: 'IN_PROGRESS' }, 'setup')).toBe(
      LAST_STEP,
    )
    expect(resolveStartStep({ furthestStep: LAST_STEP, status: 'SKIPPED' }, 'setup')).toBe(
      LAST_STEP,
    )
  })
  it('opens on the first step when not started, completed, or without a profile', () => {
    expect(resolveStartStep({ furthestStep: null, status: 'NOT_STARTED' }, 'setup')).toBe(
      FIRST_STEP,
    )
    expect(resolveStartStep({ furthestStep: LAST_STEP, status: 'COMPLETED' }, 'review')).toBe(
      FIRST_STEP,
    )
    expect(resolveStartStep(null, 'setup')).toBe(FIRST_STEP)
  })
})
