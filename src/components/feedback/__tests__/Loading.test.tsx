import { render, screen } from '@testing-library/react'
import { Loading } from 'components/feedback/Loading'
import { Button } from 'components/ui/Button'
import { describe, expect, it } from 'vitest'
import 'providers/i18n-config'

describe('Loading', () => {
  it('renders the platform loading phrase', () => {
    render(<Loading />)
    expect(screen.getByRole('status').textContent).toContain('One moment, working')
  })

  it('is announced as a polite status region', () => {
    render(<Loading />)
    const status = screen.getByRole('status')

    expect(status.getAttribute('aria-live')).toBe('polite')
    expect(status.textContent).toContain('One moment, working')
  })

  it('renders three dots with no inline style', () => {
    const { container } = render(<Loading />)

    expect(container.querySelectorAll('.loading-dot')).toHaveLength(3)
    expect(container.querySelectorAll('[style]')).toHaveLength(0)
  })

  it('merges a caller className without dropping its own', () => {
    render(<Loading className="mx-auto" />)
    const status = screen.getByRole('status')

    expect(status.className).toContain('mx-auto')
    expect(status.className).toContain('text-muted-foreground')
  })
})

describe('Button loading', () => {
  it('shows its own label when not loading', () => {
    render(<Button>Save changes</Button>)
    expect(screen.getByRole('button').textContent).toBe('Save changes')
  })

  it('keeps its label in the DOM while loading, so the button width does not collapse', () => {
    render(<Button loading>Save changes</Button>)
    expect(screen.getByRole('button').textContent).toBe('Save changes')
  })

  it('overlays a spinner while loading', () => {
    render(<Button loading>Save changes</Button>)
    const spinner = screen.getByRole('button').querySelector('svg.animate-spin')

    expect(spinner).not.toBeNull()
    expect(spinner?.getAttribute('aria-hidden')).toBe('true')
  })

  it('disables and marks itself busy while loading, so it cannot fire twice', () => {
    render(<Button loading>Save changes</Button>)
    const button = screen.getByRole('button') as HTMLButtonElement

    expect(button.disabled).toBe(true)
    expect(button.getAttribute('aria-busy')).toBe('true')
  })

  it('carries no aria-busy when idle', () => {
    render(<Button>Save changes</Button>)
    expect(screen.getByRole('button').getAttribute('aria-busy')).toBeNull()
  })

  it('stays disabled when disabled is set independently of loading', () => {
    render(<Button disabled>Save changes</Button>)
    const button = screen.getByRole('button') as HTMLButtonElement

    expect(button.disabled).toBe(true)
    expect(button.textContent).toBe('Save changes')
  })
})
