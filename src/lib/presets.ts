import type { SoundState, SoundId } from '../types'

export interface Preset {
  id: string
  name: string
  emoji: string
  description: string
  sounds: Partial<Record<SoundId, number>>
}

export const PRESETS: Preset[] = [
  {
    id: 'focus',
    name: 'Deep Focus',
    emoji: '🧠',
    description: 'Cut through distractions with layered brown noise and café ambience',
    sounds: { brownnoise: 0.6, cafe: 0.3, fan: 0.2 },
  },
  {
    id: 'sleep',
    name: 'Deep Sleep',
    emoji: '😴',
    description: 'Drift off to gentle rain and distant thunder',
    sounds: { rain: 0.7, thunder: 0.3, wind: 0.2 },
  },
  {
    id: 'meditation',
    name: 'Meditation',
    emoji: '🧘',
    description: 'Forest tranquility for mindful breathing sessions',
    sounds: { forest: 0.5, night: 0.4, brownnoise: 0.15 },
  },
  {
    id: 'storm',
    name: 'Thunderstorm',
    emoji: '🌩️',
    description: 'Full tempest — rain, wind, and rolling thunder',
    sounds: { rain: 0.8, thunder: 0.6, wind: 0.5 },
  },
  {
    id: 'fireplace',
    name: 'Cozy Evening',
    emoji: '🏠',
    description: 'Crackling fire with rain on the windows',
    sounds: { fire: 0.7, rain: 0.4, wind: 0.2 },
  },
  {
    id: 'beach',
    name: 'Beach Day',
    emoji: '🏖️',
    description: 'Rolling ocean waves under a warm breeze',
    sounds: { ocean: 0.8, wind: 0.35, forest: 0.1 },
  },
  {
    id: 'coffeeshop',
    name: 'Coffee Shop',
    emoji: '☕',
    description: 'Soft keyboard sounds in a bustling café',
    sounds: { cafe: 0.65, keyboard: 0.45, brownnoise: 0.15 },
  },
  {
    id: 'lofi',
    name: 'Lo-Fi Study',
    emoji: '🎧',
    description: 'Fan hum and late-night energy for long sessions',
    sounds: { fan: 0.5, brownnoise: 0.3, keyboard: 0.3, rain: 0.25 },
  },
]

export function buildSoundStates(sounds: Partial<Record<SoundId, number>>): SoundState[] {
  return (Object.entries(sounds) as [SoundId, number][]).map(([id, volume]) => ({
    id,
    volume,
    active: true,
  }))
}
