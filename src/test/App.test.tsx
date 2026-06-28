import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('App integration', () => {
  it('renders the app header', () => {
    render(<App />)
    expect(screen.getByText('Ambient Flow')).toBeDefined()
  })

  it('renders preset gallery', () => {
    render(<App />)
    expect(screen.getByText('Quick Presets')).toBeDefined()
    expect(screen.getByText('Deep Focus')).toBeDefined()
    expect(screen.getByText('Deep Sleep')).toBeDefined()
  })

  it('renders all sound category sections', () => {
    render(<App />)
    expect(screen.getByRole('region', { name: /Nature/ })).toBeDefined()
    expect(screen.getByRole('region', { name: /Urban/ })).toBeDefined()
    expect(screen.getByRole('region', { name: /Noise/ })).toBeDefined()
  })

  it('renders sound cards', () => {
    render(<App />)
    expect(screen.getByText('Rain')).toBeDefined()
    expect(screen.getByText('Ocean')).toBeDefined()
    expect(screen.getByText('Fireplace')).toBeDefined()
  })

  it('renders master controls', () => {
    render(<App />)
    expect(screen.getByText('Master Volume')).toBeDefined()
    expect(screen.getByRole('button', { name: /Stop All/i })).toBeDefined()
  })

  it('toggles a sound card on click', async () => {
    const user = userEvent.setup()
    render(<App />)
    const rainCard = screen.getByRole('button', { name: /Rain: stopped/ })
    await user.click(rainCard.querySelector('.sound-card__header')!)
    expect(rainCard.getAttribute('aria-pressed')).toBe('true')
  })

  it('renders timer panel', () => {
    render(<App />)
    expect(screen.getByText(/Sleep Timer/)).toBeDefined()
    expect(screen.getByText('30m')).toBeDefined()
  })

  it('renders binaural beats panel', () => {
    render(<App />)
    expect(screen.getByText(/Binaural Beats/)).toBeDefined()
    expect(screen.getByText('Alpha')).toBeDefined()
  })

  it('renders mix manager', () => {
    render(<App />)
    expect(screen.getByText(/My Mixes/)).toBeDefined()
    expect(screen.getByPlaceholderText('Name this mix…')).toBeDefined()
  })
})
