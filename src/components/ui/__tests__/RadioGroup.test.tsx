import { fireEvent, render, screen } from '@testing-library/react'
import { RadioGroup } from 'components/ui/RadioGroup'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { describe, expect, it } from 'vitest'
import 'providers/i18n-config'

const OPTIONS = [
  { label: 'Question', testId: 'kind-question', value: 'QUESTION' },
  { label: 'Solution', testId: 'kind-solution', value: 'SOLUTION' },
] as const

interface HarnessProps {
  forceError?: boolean
  onValue?: (value: string) => void
}

function Harness({ forceError, onValue }: HarnessProps) {
  const { control, setError, watch } = useForm<{ kind: 'QUESTION' | 'SOLUTION' }>({
    defaultValues: { kind: 'QUESTION' },
  })
  onValue?.(watch('kind'))

  useEffect(() => {
    if (forceError) {
      setError('kind', { message: 'auth.signUp.termsRequired', type: 'manual' })
    }
  }, [forceError, setError])

  return (
    <form>
      <RadioGroup
        control={control}
        description="Pick one"
        legend="Post kind"
        name="kind"
        options={OPTIONS}
      />
    </form>
  )
}

describe('RadioGroup', () => {
  it('renders two radio options exposing stable value and data-testid', () => {
    render(<Harness />)

    const radios = screen.getAllByRole('radio')
    expect(radios.length).toBe(2)

    const question = screen.getByTestId('kind-question')
    const solution = screen.getByTestId('kind-solution')
    expect(question.getAttribute('value')).toBe('QUESTION')
    expect(solution.getAttribute('value')).toBe('SOLUTION')
  })

  it('exposes the stable group name="kind"', () => {
    render(<Harness />)
    const named = document.querySelectorAll('input[name="kind"]')
    expect(named.length).toBeGreaterThan(0)
  })

  it('defaults to the controlled value and selecting another option changes it', () => {
    let value = ''
    render(<Harness onValue={(next) => (value = next)} />)

    expect(value).toBe('QUESTION')
    expect(screen.getByTestId('kind-question').getAttribute('aria-checked')).toBe('true')

    fireEvent.click(screen.getByTestId('kind-solution'))

    expect(value).toBe('SOLUTION')
    expect(screen.getByTestId('kind-solution').getAttribute('aria-checked')).toBe('true')
  })

  it('wires both options into Radix roving focus for arrow-key reach', () => {
    render(<Harness />)

    const radiogroup = screen.getByRole('radiogroup')
    const question = screen.getByTestId('kind-question')
    const solution = screen.getByTestId('kind-solution')

    expect(radiogroup.contains(question)).toBe(true)
    expect(radiogroup.contains(solution)).toBe(true)
    expect(question.getAttribute('data-radix-collection-item')).not.toBeNull()
    expect(solution.getAttribute('data-radix-collection-item')).not.toBeNull()
    expect(question.getAttribute('tabindex')).not.toBeNull()
    expect(solution.getAttribute('tabindex')).not.toBeNull()
  })

  it('announces an error through the reserved role="alert" slot', () => {
    render(<Harness forceError />)
    expect(screen.getByRole('alert')).not.toBeNull()
  })
})
