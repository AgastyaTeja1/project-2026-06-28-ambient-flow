import { useCallback } from 'react'
import { useStore } from '../lib/store'
import { PRESETS, buildSoundStates } from '../lib/presets'
import type { Mix } from '../types'

export function PresetGallery() {
  const { loadMix, stopAll } = useStore()

  const handlePreset = useCallback(
    (preset: (typeof PRESETS)[0]) => {
      stopAll()
      const mix: Mix = {
        id: preset.id,
        name: preset.name,
        sounds: buildSoundStates(preset.sounds),
        createdAt: Date.now(),
      }
      loadMix(mix)
    },
    [loadMix, stopAll]
  )

  return (
    <section className="presets-section" aria-label="Sound presets">
      <h2 className="section-title">Quick Presets</h2>
      <div className="presets-grid">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            className="preset-card"
            onClick={() => handlePreset(preset)}
            aria-label={`Load preset: ${preset.name}`}
          >
            <span className="preset-card__emoji" aria-hidden="true">
              {preset.emoji}
            </span>
            <span className="preset-card__name">{preset.name}</span>
            <span className="preset-card__desc">{preset.description}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
