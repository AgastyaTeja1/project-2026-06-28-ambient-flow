import { useStore } from '../lib/store'

export function MasterControls() {
  const { masterVolume, setMasterVolume, stopAll, sounds, theme, setTheme } = useStore()
  const activeCount = Object.values(sounds).filter((s) => s.active).length

  return (
    <div className="master-controls glass-panel">
      <div className="master-controls__left">
        <span className="master-label">Master Volume</span>
        <div className="master-slider-wrap">
          <span aria-hidden="true">🔇</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={masterVolume}
            onChange={(e) => setMasterVolume(Number(e.target.value))}
            className="master-slider"
            aria-label="Master volume"
          />
          <span aria-hidden="true">🔊</span>
        </div>
        <span className="master-pct">{Math.round(masterVolume * 100)}%</span>
      </div>

      <div className="master-controls__right">
        <span className="active-badge" aria-live="polite">
          {activeCount > 0 ? `${activeCount} playing` : 'All silent'}
        </span>
        <button
          className="btn btn--ghost"
          onClick={stopAll}
          disabled={activeCount === 0}
          aria-label="Stop all sounds"
        >
          ⏹ Stop All
        </button>
        <button
          className="btn btn--icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </div>
  )
}
