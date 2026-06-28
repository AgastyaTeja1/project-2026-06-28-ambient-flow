import { useCallback } from 'react'
import clsx from 'clsx'
import type { SoundDefinition, SoundState } from '../types'
import { VolumeKnob } from './VolumeKnob'
import { WaveformBar } from './WaveformBar'

interface Props {
  def: SoundDefinition
  state: SoundState
  onToggle: () => void
  onVolumeChange: (v: number) => void
}

export function SoundCard({ def, state, onToggle, onVolumeChange }: Props) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onToggle()
      }
    },
    [onToggle]
  )

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={state.active}
      aria-label={`${def.label}: ${state.active ? 'playing' : 'stopped'}`}
      className={clsx('sound-card', state.active && 'sound-card--active')}
      style={state.active ? { '--card-color': def.color } as React.CSSProperties : undefined}
      onKeyDown={handleKeyDown}
    >
      {/* Header — clickable to toggle */}
      <div className="sound-card__header" onClick={onToggle}>
        <span className="sound-card__emoji" aria-hidden="true">
          {def.emoji}
        </span>
        <div className="sound-card__info">
          <span className="sound-card__label">{def.label}</span>
          <span className="sound-card__desc">{def.description}</span>
        </div>
        <div className={clsx('sound-card__pill', state.active && 'sound-card__pill--on')}>
          {state.active ? 'ON' : 'OFF'}
        </div>
      </div>

      {/* Waveform + knob only when active */}
      {state.active && (
        <div className="sound-card__controls" onClick={(e) => e.stopPropagation()}>
          <WaveformBar color={def.color} />
          <VolumeKnob value={state.volume} onChange={onVolumeChange} color={def.color} />
        </div>
      )}
    </div>
  )
}
