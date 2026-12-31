import { render, screen, within } from '@testing-library/react'
import { axe } from 'jest-axe'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { ClickWalkthrough, LevelGrowth, LinkDiagram, PathComparison } from './visuals'

beforeAll(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })
  window.HTMLMediaElement.prototype.pause = vi.fn()
})

describe('Fidelity visuals', () => {
  it('lists all seven clicks without needing playback', () => {
    render(<ClickWalkthrough />)
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(7)
  })

  it('shows 7 clicks before and 3 after', () => {
    render(<PathComparison />)
    const [before, after] = screen.getAllByRole('list')
    expect(within(before).getAllByRole('listitem')).toHaveLength(7)
    expect(within(after).getAllByRole('listitem')).toHaveLength(3)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <ClickWalkthrough />
        <LevelGrowth />
        <LinkDiagram />
        <PathComparison />
      </>,
    )
    const results = await axe(container, { preload: false })
    expect(results.violations.map(v => v.id)).toEqual([])
  })
})
