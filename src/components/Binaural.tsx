import { useStore } from '../lib/store'

interface BinauralOption {
  hz: number
  label: string
  wave: string
  benefit: string
}

const OPTIONS: BinauralOption[] = [
  { hz: 2, label: 'Delta', wave: '0.5–4 Hz', benefit: 'Deep sleep' },
  { hz: 6, label: 'Theta', wave: '4–8 Hz', benefit: 'Meditation' },
  { hz: 10, label: 'Alpha', wave: '8–13 Hz', benefit: 'Relaxation' },
  { hz: 20, label: 'Beta', wave: '13–30 Hz', benefit: 'Focus' },
  { hz: 40, label: 'Gamma', wave: '30+ Hz', benefit: 'Flow state' },
]

export function Binaural() {
  const { binauralHz, setBinauralHz } = useStore()

  return (
    <div className="binaural-panel glass-panel">
      <h3 className="panel-title">🎧 Binaural Beats</h3>
      <p className="panel-subtitle">Use headphones for best effect</p>
      <div className="binaural-options">
        {OPTIONS.map((opt) => (
          <button
            key={opt.hz}
            className={`binaural-btn${binauralHz === opt.hz ? ' active' : ''}`}
            onClick={() => setBinauralHz(binauralHz === opt.hz ? null : opt.hz)}
            aria-pressed={binauralHz === opt.hz}
            title={`${opt.wave} — ${opt.benefit}`}
          >
            <span className="binaural-btn__label">{opt.label}</span>
            <span className="binaural-btn__wave">{opt.wave}</span>
            <span className="binaural-btn__benefit">{opt.benefit}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
