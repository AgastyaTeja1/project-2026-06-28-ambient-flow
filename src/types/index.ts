export type SoundId =
  | 'rain'
  | 'thunder'
  | 'ocean'
  | 'forest'
  | 'fire'
  | 'wind'
  | 'whitenoise'
  | 'brownnoise'
  | 'cafe'
  | 'keyboard'
  | 'fan'
  | 'night'

export type SoundCategory = 'nature' | 'urban' | 'noise'

export interface SoundDefinition {
  id: SoundId
  label: string
  emoji: string
  category: SoundCategory
  description: string
  color: string
}

export interface SoundState {
  id: SoundId
  volume: number   // 0–1
  active: boolean
}

export interface Mix {
  id: string
  name: string
  sounds: SoundState[]
  createdAt: number
}

export interface TimerState {
  durationMinutes: number | null
  startedAt: number | null
  active: boolean
}

export type Theme = 'dark' | 'light'

export interface AppState {
  sounds: Record<SoundId, SoundState>
  savedMixes: Mix[]
  timer: TimerState
  theme: Theme
  masterVolume: number
  binauralHz: number | null
  setSoundVolume: (id: SoundId, volume: number) => void
  toggleSound: (id: SoundId) => void
  setMasterVolume: (v: number) => void
  saveMix: (name: string) => void
  loadMix: (mix: Mix) => void
  deleteMix: (id: string) => void
  setTimer: (minutes: number | null) => void
  startTimer: () => void
  stopTimer: () => void
  setBinauralHz: (hz: number | null) => void
  setTheme: (t: Theme) => void
  stopAll: () => void
}
