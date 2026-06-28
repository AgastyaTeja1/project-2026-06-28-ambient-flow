import { useState } from 'react'
import { useStore } from '../lib/store'
import type { Mix } from '../types'

export function MixManager() {
  const { savedMixes, saveMix, loadMix, deleteMix, sounds } = useStore()
  const [mixName, setMixName] = useState('')
  const [saved, setSaved] = useState(false)

  const activeCount = Object.values(sounds).filter((s) => s.active).length

  const handleSave = () => {
    const name = mixName.trim() || `Mix ${savedMixes.length + 1}`
    saveMix(name)
    setMixName('')
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="mix-panel glass-panel">
      <h3 className="panel-title">💾 My Mixes</h3>

      <div className="mix-save">
        <input
          type="text"
          className="mix-input"
          placeholder="Name this mix…"
          value={mixName}
          onChange={(e) => setMixName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          maxLength={40}
          aria-label="Mix name"
        />
        <button
          className="btn btn--primary"
          onClick={handleSave}
          disabled={activeCount === 0}
          title={activeCount === 0 ? 'Activate some sounds first' : 'Save current mix'}
        >
          {saved ? '✓ Saved!' : 'Save'}
        </button>
      </div>

      {savedMixes.length === 0 && (
        <p className="mix-empty">No saved mixes yet — activate some sounds and save!</p>
      )}

      <ul className="mix-list">
        {savedMixes.map((mix: Mix) => (
          <li key={mix.id} className="mix-item">
            <button
              className="mix-item__load"
              onClick={() => loadMix(mix)}
              aria-label={`Load mix: ${mix.name}`}
            >
              <span className="mix-item__name">{mix.name}</span>
              <span className="mix-item__meta">
                {mix.sounds.filter((s) => s.active).length} sounds
              </span>
            </button>
            <button
              className="mix-item__delete"
              onClick={() => deleteMix(mix.id)}
              aria-label={`Delete mix: ${mix.name}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
