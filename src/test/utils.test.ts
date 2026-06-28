import { describe, it, expect } from 'vitest'
import { formatTime, clamp, debounce } from '../lib/utils'

describe('formatTime', () => {
  it('formats zero correctly', () => {
    expect(formatTime(0)).toBe('00:00')
  })

  it('formats seconds correctly', () => {
    expect(formatTime(30000)).toBe('00:30')
  })

  it('formats minutes and seconds correctly', () => {
    expect(formatTime(90000)).toBe('01:30')
  })

  it('formats large durations correctly', () => {
    expect(formatTime(3661000)).toBe('61:01')
  })

  it('pads single digits', () => {
    expect(formatTime(61000)).toBe('01:01')
  })
})

describe('clamp', () => {
  it('returns the value when within range', () => {
    expect(clamp(0.5, 0, 1)).toBe(0.5)
  })

  it('clamps to minimum', () => {
    expect(clamp(-0.5, 0, 1)).toBe(0)
  })

  it('clamps to maximum', () => {
    expect(clamp(1.5, 0, 1)).toBe(1)
  })

  it('handles exact bounds', () => {
    expect(clamp(0, 0, 1)).toBe(0)
    expect(clamp(1, 0, 1)).toBe(1)
  })

  it('handles custom range', () => {
    expect(clamp(50, 10, 100)).toBe(50)
    expect(clamp(5, 10, 100)).toBe(10)
    expect(clamp(150, 10, 100)).toBe(100)
  })
})

describe('debounce', () => {
  it('calls function after delay', async () => {
    let called = 0
    const fn = () => { called++ }
    const debounced = debounce(fn as (...args: unknown[]) => void, 50)
    debounced()
    debounced()
    debounced()
    expect(called).toBe(0)
    await new Promise((r) => setTimeout(r, 100))
    expect(called).toBe(1)
  })
})
