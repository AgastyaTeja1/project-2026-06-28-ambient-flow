import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppState, SoundId, SoundState, Mix } from '../types'
import { SOUND_IDS } from './soundDefinitions'
import { AudioEngine } from './audioEngine'

const engine = new AudioEngine()

const DEFAULT_SOUNDS: Record<SoundId, SoundState> = Object.fromEntries(
  SOUND_IDS.map((id) => [id, { id, volume: 0.5, active: false }])
) as Record<SoundId, SoundState>

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      sounds: DEFAULT_SOUNDS,
      savedMixes: [],
      timer: { durationMinutes: null, startedAt: null, active: false },
      theme: 'dark',
      masterVolume: 0.8,
      binauralHz: null,

      setSoundVolume: (id: SoundId, volume: number) => {
        set((state) => ({
          sounds: {
            ...state.sounds,
            [id]: { ...state.sounds[id], volume },
          },
        }))
        if (get().sounds[id].active) {
          engine.setSoundVolume(id, volume * get().masterVolume)
        }
      },

      toggleSound: (id: SoundId) => {
        const current = get().sounds[id]
        const next = !current.active
        set((state) => ({
          sounds: {
            ...state.sounds,
            [id]: { ...current, active: next },
          },
        }))
        if (next) {
          engine.startSound(id, current.volume * get().masterVolume)
        } else {
          engine.stopSound(id)
        }
      },

      setMasterVolume: (v: number) => {
        set({ masterVolume: v })
        engine.setMasterVolume(v)
      },

      saveMix: (name: string) => {
        const { sounds } = get()
        const activeSounds: SoundState[] = Object.values(sounds).filter((s) => s.active)
        const mix: Mix = {
          id: crypto.randomUUID(),
          name,
          sounds: activeSounds,
          createdAt: Date.now(),
        }
        set((state) => ({ savedMixes: [...state.savedMixes, mix] }))
      },

      loadMix: (mix: Mix) => {
        const { sounds } = get()
        // stop all currently playing
        SOUND_IDS.forEach((id) => {
          if (sounds[id].active) engine.stopSound(id)
        })
        // reset all
        const next = { ...DEFAULT_SOUNDS }
        // apply mix sounds
        mix.sounds.forEach((s) => {
          next[s.id] = { ...s }
          if (s.active) engine.startSound(s.id, s.volume * get().masterVolume)
        })
        set({ sounds: next })
      },

      deleteMix: (id: string) => {
        set((state) => ({ savedMixes: state.savedMixes.filter((m) => m.id !== id) }))
      },

      setTimer: (minutes: number | null) => {
        set((state) => ({ timer: { ...state.timer, durationMinutes: minutes } }))
      },

      startTimer: () => {
        set((state) => ({
          timer: { ...state.timer, startedAt: Date.now(), active: true },
        }))
      },

      stopTimer: () => {
        set((state) => ({
          timer: { ...state.timer, startedAt: null, active: false },
        }))
      },

      setBinauralHz: (hz: number | null) => {
        set({ binauralHz: hz })
        if (hz !== null) {
          engine.startBinaural(hz)
        } else {
          engine.stopBinaural()
        }
      },

      setTheme: (theme) => set({ theme }),

      stopAll: () => {
        engine.stopAll()
        set({ sounds: { ...DEFAULT_SOUNDS }, binauralHz: null })
      },
    }),
    {
      name: 'ambient-flow-storage',
      partialize: (state) => ({
        savedMixes: state.savedMixes,
        theme: state.theme,
        masterVolume: state.masterVolume,
      }),
    }
  )
)
