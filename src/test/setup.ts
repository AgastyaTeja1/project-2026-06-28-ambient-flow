import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock Canvas 2D context for jsdom
const mockCtx2d = {
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  strokeRect: vi.fn(),
  beginPath: vi.fn(),
  closePath: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  fill: vi.fn(),
  roundRect: vi.fn(),
  arc: vi.fn(),
  createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
  fillStyle: '',
  strokeStyle: '',
  globalAlpha: 1,
  lineWidth: 1,
  filter: '',
}
HTMLCanvasElement.prototype.getContext = vi.fn(
  () => mockCtx2d
) as unknown as typeof HTMLCanvasElement.prototype.getContext

// Mock AudioContext since jsdom doesn't have it
class MockGainNode {
  gain = { value: 1, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), setTargetAtTime: vi.fn() }
  connect = vi.fn()
  disconnect = vi.fn()
}

class MockOscillatorNode {
  frequency = { value: 440 }
  type = 'sine'
  connect = vi.fn()
  disconnect = vi.fn()
  start = vi.fn()
  stop = vi.fn()
}

class MockAudioBufferSourceNode {
  buffer: AudioBuffer | null = null
  loop = false
  connect = vi.fn()
  disconnect = vi.fn()
  start = vi.fn()
  stop = vi.fn()
}

class MockBiquadFilter {
  type = 'lowpass'
  frequency = { value: 440 }
  Q = { value: 1 }
  connect = vi.fn()
  disconnect = vi.fn()
}

class MockChannelMerger {
  connect = vi.fn()
  disconnect = vi.fn()
}

class MockAudioBuffer {
  constructor(
    public numberOfChannels: number,
    public length: number,
    public sampleRate: number
  ) {}
  getChannelData = vi.fn(() => new Float32Array(this.length))
}

const mockCtx = {
  state: 'running',
  currentTime: 0,
  sampleRate: 44100,
  destination: {},
  resume: vi.fn().mockResolvedValue(undefined),
  createGain: vi.fn(() => new MockGainNode()),
  createOscillator: vi.fn(() => new MockOscillatorNode()),
  createBufferSource: vi.fn(() => new MockAudioBufferSourceNode()),
  createBiquadFilter: vi.fn(() => new MockBiquadFilter()),
  createBuffer: vi.fn((ch, len, sr) => new MockAudioBuffer(ch, len, sr)),
  createChannelMerger: vi.fn(() => new MockChannelMerger()),
}

vi.stubGlobal('AudioContext', vi.fn(() => mockCtx))
vi.stubGlobal('crypto', {
  randomUUID: () => `test-uuid-${Math.random().toString(36).slice(2)}`,
})
