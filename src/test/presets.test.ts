import { describe, it, expect } from 'vitest'
import { PRESETS, buildSoundStates } from '../lib/presets'
import { SOUND_IDS } from '../lib/soundDefinitions'

describe('PRESETS', () => {
  it('has at least 5 presets', () => {
    expect(PRESETS.length).toBeGreaterThanOrEqual(5)
  })

  it('every preset has required fields', () => {
    for (const p of PRESETS) {
      expect(p.id).toBeTruthy()
      expect(p.name).toBeTruthy()
      expect(p.emoji).toBeTruthy()
      expect(p.description).toBeTruthy()
      expect(Object.keys(p.sounds).length).toBeGreaterThan(0)
    }
  })

  it('preset sound volumes are in 0-1 range', () => {
    for (const p of PRESETS) {
      for (const [, volume] of Object.entries(p.sounds)) {
        expect(volume).toBeGreaterThanOrEqual(0)
        expect(volume).toBeLessThanOrEqual(1)
      }
    }
  })

  it('preset sound IDs are valid', () => {
    for (const p of PRESETS) {
      for (const id of Object.keys(p.sounds)) {
        expect(SOUND_IDS).toContain(id)
      }
    }
  })

  it('preset IDs are unique', () => {
    const ids = PRESETS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('buildSoundStates', () => {
  it('converts preset sounds to SoundState array', () => {
    const result = buildSoundStates({ rain: 0.7, ocean: 0.5 })
    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ id: 'rain', volume: 0.7, active: true })
    expect(result[1]).toMatchObject({ id: 'ocean', volume: 0.5, active: true })
  })

  it('returns empty array for empty input', () => {
    expect(buildSoundStates({})).toHaveLength(0)
  })

  it('all results have active: true', () => {
    const result = buildSoundStates({ fire: 0.8, wind: 0.4, fan: 0.6 })
    expect(result.every((s) => s.active)).toBe(true)
  })
})
