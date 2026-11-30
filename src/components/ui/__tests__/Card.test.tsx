import { render, screen } from '@testing-library/react'
import { Card, CardBase } from 'components/ui/Card'
import { describe, expect, it } from 'vitest'

describe('Card', () => {
  it('renders its children inside the card surface element', () => {
    render(<Card>Inside the card</Card>)
    const card = screen.getByText('Inside the card')

    expect(card.dataset.slot).toBe('card')
    expect(card.className).toContain('border')
    expect(card.className).toContain('bg-card')
    expect(card.className).toContain('shadow-card')
    expect(card.className).toContain('p-5')
  })
})

describe('CardBase', () => {
  it('renders the flat surface without the enhanced padding and merges a passed className', () => {
    render(<CardBase className="custom-class">Raw surface</CardBase>)
    const card = screen.getByText('Raw surface')

    expect(card.className).toContain('border')
    expect(card.className).toContain('bg-card')
    expect(card.className).toContain('custom-class')
    expect(card.className).not.toContain('p-5')
  })
})
