import { describe, it, expect, beforeEach } from 'vitest'
import { AudioEngine } from '../lib/audioEngine'

describe('AudioEngine', () => {
  let engine: AudioEngine

  beforeEach(() => {
    engine = new AudioEngine()
  })

  it('reports sound not active before start', () => {
    expect(engine.isActive('rain')).toBe(false)
  })

  it('starts a sound and marks it active', () => {
    engine.startSound('rain', 0.5)
    expect(engine.isActive('rain')).toBe(true)
  })

  it('does not double-start the same sound', () => {
    engine.startSound('ocean', 0.5)
    engine.startSound('ocean', 0.8)
    expect(engine.isActive('ocean')).toBe(true)
  })

  it('stops a sound and marks it inactive', () => {
    engine.startSound('fire', 0.5)
    engine.stopSound('fire')
    expect(engine.isActive('fire')).toBe(false)
  })

  it('handles stopping a non-existent sound gracefully', () => {
    expect(() => engine.stopSound('wind')).not.toThrow()
  })

  it('starts multiple different sounds independently', () => {
    engine.startSound('rain', 0.4)
    engine.startSound('forest', 0.6)
    engine.startSound('cafe', 0.3)
    expect(engine.isActive('rain')).toBe(true)
    expect(engine.isActive('forest')).toBe(true)
    expect(engine.isActive('cafe')).toBe(true)
  })

  it('stopAll deactivates all sounds', () => {
    engine.startSound('rain', 0.5)
    engine.startSound('ocean', 0.5)
    engine.stopAll()
    expect(engine.isActive('rain')).toBe(false)
    expect(engine.isActive('ocean')).toBe(false)
  })

  it('setMasterVolume does not throw', () => {
    engine.startSound('whitenoise', 0.5)
    expect(() => engine.setMasterVolume(0.3)).not.toThrow()
  })

  it('setSoundVolume does not throw for active sound', () => {
    engine.startSound('brownnoise', 0.5)
    expect(() => engine.setSoundVolume('brownnoise', 0.8)).not.toThrow()
  })

  it('setSoundVolume does not throw for inactive sound', () => {
    expect(() => engine.setSoundVolume('fan', 0.8)).not.toThrow()
  })

  it('binaural start and stop do not throw', () => {
    expect(() => engine.startBinaural(10)).not.toThrow()
    expect(() => engine.stopBinaural()).not.toThrow()
  })
})
