/**
 * Web Audio API engine that generates all ambient sounds algorithmically —
 * no audio files required. Each generator creates noise/oscillators and
 * shapes them with filters, envelopes, and modulation to produce convincing
 * natural textures.
 */

import type { SoundId } from '../types'

interface SoundNodes {
  gain: GainNode
  stop: () => void
}

export class AudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private sounds = new Map<SoundId, SoundNodes>()
  private binauralNodes: { stop: () => void } | null = null

  private getCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.masterGain = this.ctx.createGain()
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  setMasterVolume(v: number): void {
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(v, this.getCtx().currentTime, 0.05)
    }
  }

  startSound(id: SoundId, volume: number): void {
    if (this.sounds.has(id)) return
    const ctx = this.getCtx()
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.5)
    gain.connect(this.masterGain!)

    const stopFn = GENERATORS[id](ctx, gain)
    this.sounds.set(id, { gain, stop: stopFn })
  }

  stopSound(id: SoundId): void {
    const s = this.sounds.get(id)
    if (!s) return
    const ctx = this.getCtx()
    s.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.3)
    setTimeout(() => {
      s.stop()
      s.gain.disconnect()
    }, 1500)
    this.sounds.delete(id)
  }

  setSoundVolume(id: SoundId, volume: number): void {
    const s = this.sounds.get(id)
    if (!s) return
    s.gain.gain.setTargetAtTime(volume, this.getCtx().currentTime, 0.05)
  }

  startBinaural(hz: number): void {
    this.stopBinaural()
    const ctx = this.getCtx()
    const baseFreq = 200

    const leftOsc = ctx.createOscillator()
    const rightOsc = ctx.createOscillator()
    leftOsc.frequency.value = baseFreq
    rightOsc.frequency.value = baseFreq + hz
    leftOsc.type = 'sine'
    rightOsc.type = 'sine'

    const leftGain = ctx.createGain()
    const rightGain = ctx.createGain()
    leftGain.gain.value = 0.05
    rightGain.gain.value = 0.05

    const merger = ctx.createChannelMerger(2)
    leftOsc.connect(leftGain)
    rightOsc.connect(rightGain)
    leftGain.connect(merger, 0, 0)
    rightGain.connect(merger, 0, 1)
    merger.connect(this.masterGain!)

    leftOsc.start()
    rightOsc.start()

    this.binauralNodes = {
      stop: () => {
        leftOsc.stop()
        rightOsc.stop()
        merger.disconnect()
      },
    }
  }

  stopBinaural(): void {
    this.binauralNodes?.stop()
    this.binauralNodes = null
  }

  stopAll(): void {
    for (const id of this.sounds.keys()) {
      this.stopSound(id)
    }
    this.stopBinaural()
  }

  isActive(id: SoundId): boolean {
    return this.sounds.has(id)
  }
}

// ─── Noise Generators ─────────────────────────────────────────────────────────

function createNoiseBuffer(ctx: AudioContext, seconds = 2): AudioBuffer {
  const len = ctx.sampleRate * seconds
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  return buf
}

function loopNoise(ctx: AudioContext, buf: AudioBuffer): AudioBufferSourceNode {
  const src = ctx.createBufferSource()
  src.buffer = buf
  src.loop = true
  src.start()
  return src
}

type Generator = (ctx: AudioContext, out: GainNode) => () => void

const GENERATORS: Record<SoundId, Generator> = {
  // ── Rain: band-pass filtered white noise ──
  rain: (ctx, out) => {
    const buf = createNoiseBuffer(ctx, 3)
    const src = loopNoise(ctx, buf)

    const bpf = ctx.createBiquadFilter()
    bpf.type = 'bandpass'
    bpf.frequency.value = 1200
    bpf.Q.value = 0.3

    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 400

    src.connect(hp)
    hp.connect(bpf)
    bpf.connect(out)
    return () => src.stop()
  },

  // ── Thunder: periodic bursts of low-frequency noise ──
  thunder: (ctx, out) => {
    let stopped = false
    const fire = () => {
      if (stopped) return
      const buf = createNoiseBuffer(ctx, 4)
      const src = ctx.createBufferSource()
      src.buffer = buf
      src.start()

      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 200

      const env = ctx.createGain()
      const t = ctx.currentTime
      env.gain.setValueAtTime(0, t)
      env.gain.linearRampToValueAtTime(1, t + 0.1)
      env.gain.exponentialRampToValueAtTime(0.001, t + 3.5)

      src.connect(lp)
      lp.connect(env)
      env.connect(out)
      src.stop(t + 4)

      const next = 8000 + Math.random() * 20000
      setTimeout(fire, next)
    }
    const firstDelay = setTimeout(fire, 2000 + Math.random() * 5000)
    return () => {
      stopped = true
      clearTimeout(firstDelay)
    }
  },

  // ── Ocean: amplitude-modulated low-pass noise simulating wave rhythm ──
  ocean: (ctx, out) => {
    const buf = createNoiseBuffer(ctx, 4)
    const src = loopNoise(ctx, buf)

    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 600
    lp.Q.value = 0.5

    const waveLfo = ctx.createOscillator()
    waveLfo.frequency.value = 0.15
    waveLfo.type = 'sine'

    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.5

    const ampMod = ctx.createGain()
    ampMod.gain.value = 0.5

    waveLfo.connect(lfoGain)
    lfoGain.connect(ampMod.gain)
    waveLfo.start()

    src.connect(lp)
    lp.connect(ampMod)
    ampMod.connect(out)
    return () => {
      src.stop()
      waveLfo.stop()
    }
  },

  // ── Forest: high-freq rustles + FM birds ──
  forest: (ctx, out) => {
    const rustleBuf = createNoiseBuffer(ctx, 3)
    const rustleSrc = loopNoise(ctx, rustleBuf)
    const rustleFilter = ctx.createBiquadFilter()
    rustleFilter.type = 'highpass'
    rustleFilter.frequency.value = 3000
    const rustleGain = ctx.createGain()
    rustleGain.gain.value = 0.3
    rustleSrc.connect(rustleFilter)
    rustleFilter.connect(rustleGain)
    rustleGain.connect(out)

    const birdOscs: OscillatorNode[] = []
    let birdTimer: ReturnType<typeof setTimeout>
    let stopped = false

    const chirp = () => {
      if (stopped) return
      const carrier = ctx.createOscillator()
      const modulator = ctx.createOscillator()
      const modGain = ctx.createGain()
      const env = ctx.createGain()
      const freq = 2200 + Math.random() * 1500

      carrier.frequency.value = freq
      modulator.frequency.value = freq * 2.1
      modGain.gain.value = freq * 1.5
      carrier.type = 'sine'
      modulator.type = 'sine'

      const t = ctx.currentTime
      env.gain.setValueAtTime(0, t)
      env.gain.linearRampToValueAtTime(0.08, t + 0.05)
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.35)

      modulator.connect(modGain)
      modGain.connect(carrier.frequency)
      carrier.connect(env)
      env.connect(out)
      carrier.start(t)
      modulator.start(t)
      carrier.stop(t + 0.4)
      modulator.stop(t + 0.4)
      birdOscs.push(carrier, modulator)

      birdTimer = setTimeout(chirp, 800 + Math.random() * 3000)
    }
    birdTimer = setTimeout(chirp, 500)

    return () => {
      stopped = true
      clearTimeout(birdTimer)
      rustleSrc.stop()
      birdOscs.forEach((o) => { try { o.stop() } catch { /* already stopped */ } })
    }
  },

  // ── Fire: filtered noise with random amplitude pops ──
  fire: (ctx, out) => {
    const buf = createNoiseBuffer(ctx, 3)
    const src = loopNoise(ctx, buf)

    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 400
    lp.Q.value = 1

    const crackleGain = ctx.createGain()
    crackleGain.gain.value = 0.6

    let stopped = false
    const scheduleCreaks = () => {
      if (stopped) return
      const t = ctx.currentTime
      const amp = 0.2 + Math.random() * 0.8
      crackleGain.gain.setTargetAtTime(amp, t, 0.01 + Math.random() * 0.05)
      setTimeout(scheduleCreaks, 50 + Math.random() * 200)
    }
    scheduleCreaks()

    src.connect(lp)
    lp.connect(crackleGain)
    crackleGain.connect(out)
    return () => {
      stopped = true
      src.stop()
    }
  },

  // ── Wind: slow LFO sweeping bandpass noise ──
  wind: (ctx, out) => {
    const buf = createNoiseBuffer(ctx, 4)
    const src = loopNoise(ctx, buf)

    const bpf = ctx.createBiquadFilter()
    bpf.type = 'bandpass'
    bpf.frequency.value = 800
    bpf.Q.value = 1.5

    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.05
    lfo.type = 'sine'

    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 400

    lfo.connect(lfoGain)
    lfoGain.connect(bpf.frequency)
    lfo.start()

    src.connect(bpf)
    bpf.connect(out)
    return () => {
      src.stop()
      lfo.stop()
    }
  },

  // ── White Noise: flat spectrum ──
  whitenoise: (ctx, out) => {
    const buf = createNoiseBuffer(ctx, 2)
    const src = loopNoise(ctx, buf)
    src.connect(out)
    return () => src.stop()
  },

  // ── Brown Noise: low-pass filtered, integrated white noise ──
  brownnoise: (ctx, out) => {
    const len = ctx.sampleRate * 3
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1
      data[i] = (last + 0.02 * white) / 1.02
      last = data[i]
      data[i] *= 3.5
    }
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.loop = true
    src.connect(out)
    src.start()
    return () => src.stop()
  },

  // ── Café: multiple narrow bandpass noise bands mimicking chatter ──
  cafe: (ctx, out) => {
    const buf = createNoiseBuffer(ctx, 4)
    const srcs: AudioBufferSourceNode[] = []
    const freqs = [300, 600, 1000, 1500, 2500]

    freqs.forEach((freq) => {
      const src = ctx.createBufferSource()
      src.buffer = buf
      src.loop = true

      const bpf = ctx.createBiquadFilter()
      bpf.type = 'bandpass'
      bpf.frequency.value = freq
      bpf.Q.value = 3

      const g = ctx.createGain()
      g.gain.value = 0.15

      // slight amplitude modulation per band
      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.3 + Math.random() * 0.5
      const lg = ctx.createGain()
      lg.gain.value = 0.08
      lfo.connect(lg)
      lg.connect(g.gain)
      lfo.start()

      src.connect(bpf)
      bpf.connect(g)
      g.connect(out)
      src.start()
      srcs.push(src)
    })
    return () => srcs.forEach((s) => s.stop())
  },

  // ── Keyboard: random low-energy clicks via short noise bursts ──
  keyboard: (ctx, out) => {
    let stopped = false

    const click = () => {
      if (stopped) return
      const len = Math.floor(ctx.sampleRate * 0.015)
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len)

      const src = ctx.createBufferSource()
      src.buffer = buf
      const hp = ctx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.value = 2000
      const g = ctx.createGain()
      g.gain.value = 0.4
      src.connect(hp)
      hp.connect(g)
      g.connect(out)
      src.start()

      const next = 100 + Math.random() * 500
      setTimeout(click, next)
    }
    const t = setTimeout(click, 100)
    return () => {
      stopped = true
      clearTimeout(t)
    }
  },

  // ── Fan: steady low-frequency hum ──
  fan: (ctx, out) => {
    const hum = ctx.createOscillator()
    hum.frequency.value = 60
    hum.type = 'sawtooth'

    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 150

    const g = ctx.createGain()
    g.gain.value = 0.15

    hum.connect(lp)
    lp.connect(g)
    g.connect(out)
    hum.start()
    return () => hum.stop()
  },

  // ── Night / Crickets: FM synthesis at cricket frequencies ──
  night: (ctx, out) => {
    const oscs: OscillatorNode[] = []
    const groups: Array<{ stop: () => void }> = []
    let stopped = false

    const addCricket = (baseFreq: number, chirpRate: number) => {
      const carrier = ctx.createOscillator()
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      const env = ctx.createGain()

      carrier.frequency.value = baseFreq
      carrier.type = 'sine'
      lfo.frequency.value = chirpRate
      lfo.type = 'square'
      lfoGain.gain.value = 0.15

      lfo.connect(lfoGain)
      lfoGain.connect(env.gain)
      carrier.connect(env)
      env.connect(out)

      carrier.start()
      lfo.start()
      oscs.push(carrier, lfo)
      return { stop: () => { carrier.stop(); lfo.stop() } }
    }

    for (let i = 0; i < 5; i++) {
      if (!stopped) {
        const g = addCricket(3500 + Math.random() * 500, 18 + Math.random() * 8)
        groups.push(g)
      }
    }
    return () => {
      stopped = true
      groups.forEach((g) => g.stop())
    }
  },
}
