import { describe, it, expect } from 'vitest'
import { SOUND_DEFINITIONS, SOUND_IDS } from '../lib/soundDefinitions'
import type { SoundId } from '../types'

describe('SOUND_DEFINITIONS', () => {
  it('contains all expected sound IDs', () => {
    const expected: SoundId[] = [
      'rain', 'thunder', 'ocean', 'forest', 'fire', 'wind',
      'whitenoise', 'brownnoise', 'cafe', 'keyboard', 'fan', 'night',
    ]
    expect(SOUND_IDS).toEqual(expect.arrayContaining(expected))
    expect(SOUND_IDS).toHaveLength(expected.length)
  })

  it('every definition has required fields', () => {
    for (const id of SOUND_IDS) {
      const def = SOUND_DEFINITIONS[id]
      expect(def.id).toBe(id)
      expect(def.label).toBeTruthy()
      expect(def.emoji).toBeTruthy()
      expect(['nature', 'urban', 'noise']).toContain(def.category)
      expect(def.description).toBeTruthy()
      expect(def.color).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it('categories cover all sounds', () => {
    const categories = new Set(SOUND_IDS.map((id) => SOUND_DEFINITIONS[id].category))
    expect(categories).toContain('nature')
    expect(categories).toContain('urban')
    expect(categories).toContain('noise')
  })

  it('has at least 2 nature sounds', () => {
    const nature = SOUND_IDS.filter((id) => SOUND_DEFINITIONS[id].category === 'nature')
    expect(nature.length).toBeGreaterThanOrEqual(2)
  })
})
