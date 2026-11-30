import { fireEvent, render, screen } from '@testing-library/react'
import { OtpInput } from 'components/ui/InputOtp'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

interface HarnessProps {
  onComplete?: () => void
  onValue?: (value: string) => void
}

function Harness({ onComplete, onValue }: HarnessProps) {
  const { control, watch } = useForm<{ code: string }>({ defaultValues: { code: '' } })
  onValue?.(watch('code'))

  return (
    <OtpInput control={control} label="Verification code" name="code" onComplete={onComplete} />
  )
}

describe('OtpInput', () => {
  it('renders a labelled field with six slots', () => {
    render(<Harness />)

    expect(screen.getByText('Verification code')).not.toBeNull()
    const slots = document.querySelectorAll('[data-slot="input-otp-slot"]')
    expect(slots.length).toBe(6)
  })

  it('fills slots left to right from the entered value and sets the form value', () => {
    let value = ''
    render(<Harness onValue={(next) => (value = next)} />)

    fireEvent.change(screen.getByRole('textbox'), { target: { value: '123456' } })

    expect(value).toBe('123456')
    const slots = document.querySelectorAll('[data-slot="input-otp-slot"]')
    expect(slots[0]?.textContent).toBe('1')
    expect(slots[5]?.textContent).toBe('6')
  })

  it('fires onComplete once when all six digits are entered', () => {
    const onComplete = vi.fn()
    render(<Harness onComplete={onComplete} />)

    fireEvent.change(screen.getByRole('textbox'), { target: { value: '123456' } })

    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('rejects non-digit characters', () => {
    let value = ''
    render(<Harness onValue={(next) => (value = next)} />)

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'abc' } })

    expect(value).toBe('')
  })
})
