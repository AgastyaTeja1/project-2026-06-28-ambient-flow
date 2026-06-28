import { useEffect } from 'react'
import { useStore } from './lib/store'
import { SOUND_DEFINITIONS, SOUND_IDS } from './lib/soundDefinitions'
import { SoundCard } from './components/SoundCard'
import { PresetGallery } from './components/PresetGallery'
import { MasterControls } from './components/MasterControls'
import { Timer } from './components/Timer'
import { Binaural } from './components/Binaural'
import { MixManager } from './components/MixManager'
import { AuroraBackground } from './components/AuroraBackground'

const CATEGORIES = [
  { id: 'nature', label: '🌿 Nature' },
  { id: 'urban', label: '🏙️ Urban' },
  { id: 'noise', label: '🎛️ Noise' },
] as const

export default function App() {
  const { sounds, toggleSound, setSoundVolume, theme } = useStore()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <AuroraBackground />
      <div className="app">
        {/* Header */}
        <header className="app-header">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
              <defs>
                <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <circle cx="16" cy="16" r="16" fill="url(#lg)" />
              <path d="M8 18 Q16 8 24 18" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M10 22 Q16 14 22 22" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity={0.7} />
            </svg>
            <span className="logo-text">Ambient Flow</span>
          </div>
          <p className="app-tagline">Craft your perfect soundscape</p>
        </header>

        <MasterControls />

        <main className="app-main">
          {/* Presets */}
          <PresetGallery />

          {/* Sound grid by category */}
          {CATEGORIES.map((cat) => {
            const ids = SOUND_IDS.filter((id) => SOUND_DEFINITIONS[id].category === cat.id)
            return (
              <section key={cat.id} aria-label={cat.label}>
                <h2 className="section-title">{cat.label}</h2>
                <div className="sounds-grid">
                  {ids.map((id) => (
                    <SoundCard
                      key={id}
                      def={SOUND_DEFINITIONS[id]}
                      state={sounds[id]}
                      onToggle={() => toggleSound(id)}
                      onVolumeChange={(v) => setSoundVolume(id, v)}
                    />
                  ))}
                </div>
              </section>
            )
          })}

          {/* Side panels */}
          <div className="side-panels">
            <Timer />
            <Binaural />
            <MixManager />
          </div>
        </main>

        <footer className="app-footer">
          <p>All sounds generated algorithmically — no audio files needed.</p>
        </footer>
      </div>
    </>
  )
}
