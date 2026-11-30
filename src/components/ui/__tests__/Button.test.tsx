import { render, screen } from '@testing-library/react'
import { Button, ButtonBase } from 'components/ui/Button'
import { describe, expect, it } from 'vitest'

describe('Button without an initialised i18n runtime', () => {
  it('shows a spinner while loading and ships no raw i18n key', () => {
    render(<Button loading>Send it in</Button>)
    const button = screen.getByRole('button')

    expect(button.querySelector('svg.animate-spin')).not.toBeNull()
    expect(button.textContent).toBe('Send it in')
    expect(button.textContent).not.toContain('common.loading')
  })

  it('renders its own label untouched when idle', () => {
    render(<Button>Send it in</Button>)
    expect(screen.getByRole('button').textContent).toBe('Send it in')
  })
})

describe('ButtonBase', () => {
  it('renders the variant classes and data attributes without the loading state', () => {
    render(
      <ButtonBase size="sm" variant="secondary">
        Filter
      </ButtonBase>,
    )
    const button = screen.getByRole('button')

    expect(button.className).toContain('bg-secondary')
    expect(button.className).toContain('h-8')
    expect(button.dataset.variant).toBe('secondary')
    expect(button.dataset.size).toBe('sm')
    expect(button.hasAttribute('aria-busy')).toBe(false)
  })
})
