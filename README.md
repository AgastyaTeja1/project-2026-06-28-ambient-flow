# 🎵 Ambient Flow

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-4-orange)
![License](https://img.shields.io/badge/License-MIT-green)
![Tests](https://img.shields.io/badge/Tests-43%20passing-brightgreen)
![Build](https://img.shields.io/badge/Build-passing-brightgreen)

**Craft your perfect soundscape — 12 ambient sounds generated entirely by the Web Audio API, zero audio files.**

---

## Problem Statement

Modern workers, students, and creatives need focused environments to do their best work. Open offices are noisy; home offices are too quiet or too chaotic. Coffee shops help some people but are inaccessible to others. And YouTube "lo-fi" streams and white noise apps require an internet connection and often contain ads.

Ambient Flow solves this by generating every sound algorithmically inside the browser using the Web Audio API — filtered noise generators, frequency-modulated oscillators, and envelope-shaped bursts that combine to produce convincing rain, ocean waves, crackling fire, birdsong, café chatter, and more. No audio files. No CDN. No ads. Works offline after first load.

The second problem is flexibility: most noise apps give you ONE sound. Ambient Flow lets you layer any combination of sounds at individually controlled volumes, save your favourite mixes, and set a sleep timer — all persisted in localStorage across sessions.

---

## Features

- **12 algorithmically generated sounds** — Rain, Thunder, Ocean, Forest, Fire, Wind, White Noise, Brown Noise, Café, Keyboard, Fan, Crickets
- **Zero audio files** — every texture synthesised in real-time via the Web Audio API (filtered noise, FM synthesis, LFO modulation)
- **Per-sound volume knobs** — drag up/down or use arrow keys; fully accessible
- **Animated waveform visualiser** — Canvas-based bar animation per active sound
- **8 one-click presets** — Deep Focus, Deep Sleep, Thunderstorm, Cozy Evening, Beach Day, Coffee Shop, Lo-Fi Study, Meditation
- **Mix save/load/delete** — persist any blend of sounds with custom names in localStorage
- **Sleep timer** — 5, 15, 30, 45, 60, or 90 minutes; auto-stops all sounds
- **Binaural beats** — overlay Delta/Theta/Alpha/Beta/Gamma sine tones for focus or relaxation (headphones recommended)
- **Master volume** — global gain control
- **Dark / Light theme** — full toggle, persisted
- **Aurora background** — reactive canvas animation intensifies as more sounds play
- **Fully keyboard accessible** — all controls reachable via Tab, all sliders via arrow keys, all cards via Enter/Space
- **Offline-capable** — pure static site, no external API calls

---

## Tech Stack

| Technology | Purpose | Why Chosen |
|---|---|---|
| React 18 | UI component tree | Concurrent features, hooks, stable |
| TypeScript 5 (strict) | Type safety | Catch errors at compile time, not runtime |
| Vite 5 | Build tool & dev server | Fastest HMR, native ESM, sub-second cold starts |
| Zustand 4 | Global state | Minimal boilerplate, no context providers, persist middleware |
| Web Audio API | Sound synthesis | Browser-native, zero dependencies, offline-capable |
| Canvas 2D API | Aurora background + waveforms | GPU-accelerated, no lib needed |
| Vitest + Testing Library | Unit & integration tests | Co-located with Vite, no Jest config |
| nginx | Production server | Tiny footprint, perfect for SPA with static assets |

---

## Architecture

```
Browser
  │
  ├── React App (Vite SPA)
  │     ├── App.tsx ──── layout + category rendering
  │     ├── components/
  │     │     ├── AuroraBackground  ─── Canvas reactive background
  │     │     ├── MasterControls    ─── global volume + stop-all + theme
  │     │     ├── PresetGallery     ─── 8 one-click preset cards
  │     │     ├── SoundCard         ─── toggle + waveform + knob per sound
  │     │     ├── WaveformBar       ─── animated Canvas bar chart
  │     │     ├── VolumeKnob        ─── SVG arc knob (drag + keyboard)
  │     │     ├── Timer             ─── countdown sleep timer
  │     │     ├── Binaural          ─── binaural beat selector
  │     │     └── MixManager        ─── save / load / delete named mixes
  │     │
  │     ├── lib/
  │     │     ├── audioEngine.ts    ─── AudioContext singleton + 12 generators
  │     │     ├── store.ts          ─── Zustand store (state + audio bridge)
  │     │     ├── soundDefinitions  ─── metadata (label, emoji, color, category)
  │     │     ├── presets.ts        ─── 8 built-in preset configs
  │     │     └── utils.ts          ─── formatTime, clamp, debounce
  │     │
  │     └── types/index.ts          ─── all shared TypeScript interfaces
  │
  └── Web Audio API (native)
        AudioContext → masterGain → destination
           │
           └── per-sound GainNode ─ generators:
                 rain      → bandpass-filtered white noise
                 thunder   → low-pass noise + envelope bursts
                 ocean     → LFO-amplitude-modulated low-pass noise
                 forest    → high-pass rustles + FM bird chirps
                 fire      → low-pass noise + random amplitude pops
                 wind      → bandpass noise + LFO frequency sweep
                 whitenoise→ flat-spectrum buffer loop
                 brownnoise→ Brownian integrated noise buffer
                 cafe      → 5 bandpass bands + LFO modulation
                 keyboard  → random short-burst noise clicks
                 fan       → sawtooth oscillator + low-pass
                 night     → FM cricket chirp synthesis (5 voices)
```

---

## Project Structure

```
project-2026-06-28-ambient-flow/
├── src/
│   ├── components/
│   │   ├── AuroraBackground.tsx  # Canvas aurora waves behind the UI
│   │   ├── Binaural.tsx          # Binaural beat mode selector
│   │   ├── MasterControls.tsx    # Master volume, stop-all, theme toggle
│   │   ├── MixManager.tsx        # Save/load/delete named mixes
│   │   ├── PresetGallery.tsx     # 8 quick-start presets
│   │   ├── SoundCard.tsx         # Per-sound toggle, waveform, knob
│   │   ├── Timer.tsx             # Sleep timer countdown
│   │   ├── VolumeKnob.tsx        # SVG arc knob (drag + keyboard nav)
│   │   └── WaveformBar.tsx       # Animated Canvas bar waveform
│   ├── lib/
│   │   ├── audioEngine.ts        # AudioContext + 12 generator algorithms
│   │   ├── presets.ts            # Built-in preset definitions
│   │   ├── soundDefinitions.ts   # Sound metadata (label, color, category)
│   │   ├── store.ts              # Zustand store + audio bridge
│   │   └── utils.ts              # Utilities (formatTime, clamp, debounce)
│   ├── styles/
│   │   └── global.css            # Design system, glassmorphism, animations
│   ├── test/
│   │   ├── setup.ts              # Vitest jsdom setup + AudioContext mock
│   │   ├── App.test.tsx          # Integration tests (render + interaction)
│   │   ├── audioEngine.test.ts   # Unit tests for AudioEngine class
│   │   ├── presets.test.ts       # Unit tests for preset definitions
│   │   ├── soundDefinitions.test.ts # Unit tests for sound metadata
│   │   └── utils.test.ts         # Unit tests for utility functions
│   ├── types/
│   │   └── index.ts              # All shared TypeScript interfaces
│   ├── App.tsx                   # Root app component
│   └── main.tsx                  # React entry point
├── public/
│   └── icon.svg                  # App favicon
├── Dockerfile                    # Multi-stage: build → nginx
├── Dockerfile.dev                # Dev image with hot reload
├── docker-compose.yml            # Production stack
├── docker-compose.dev.yml        # Development stack
├── nginx.conf                    # SPA routing + security headers
├── vite.config.ts                # Vite + Vitest config
├── tsconfig.json                 # TypeScript strict config
├── eslint.config.js              # ESLint flat config
├── .prettierrc                   # Prettier config
└── .env.example                  # Environment variable documentation
```

---

## Quick Start (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-06-28-ambient-flow.git
cd project-2026-06-28-ambient-flow
cp .env.example .env
docker-compose up -d
```

Then open **http://localhost:3000**

---

## Local Dev Setup

### Prerequisites
- Node.js 20+
- npm 9+

### Install

```bash
npm install
```

### Configure

```bash
cp .env.example .env
# Edit .env if needed (all defaults work out of the box)
```

### Run

```bash
npm run dev
# → http://localhost:5173
```

### Test

```bash
npm test           # run all tests once
npm run test:watch # watch mode
```

### Build

```bash
npm run build      # production build → dist/
npm run preview    # preview production build locally
```

### Lint & Format

```bash
npm run lint       # ESLint
npm run lint:fix   # auto-fix
npm run format     # Prettier
npm run typecheck  # TypeScript only
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `VITE_APP_NAME` | No | `Ambient Flow` | App display name | `My Soundscape` |
| `VITE_APP_VERSION` | No | `1.0.0` | Displayed version | `2.0.0` |
| `VITE_ENABLE_BINAURAL` | No | `true` | Show binaural beats panel | `false` |

> All `VITE_` variables are compiled into the static bundle at build time.

---

## API Documentation

Ambient Flow is a fully client-side application with no backend API. All state is managed in the browser via Zustand + localStorage.

### AudioEngine Public Interface

```typescript
class AudioEngine {
  startSound(id: SoundId, volume: number): void
  // Start a sound generator. Volume 0–1. No-op if already playing.

  stopSound(id: SoundId): void
  // Fade out and stop a sound over 1.5s. No-op if not playing.

  setSoundVolume(id: SoundId, volume: number): void
  // Set gain for a playing sound. No-op if not playing.

  setMasterVolume(v: number): void
  // Set master gain node. Affects all sounds simultaneously.

  startBinaural(hz: number): void
  // Start binaural beat: left=200Hz, right=(200+hz)Hz. Replaces any existing.

  stopBinaural(): void
  // Stop binaural oscillators.

  stopAll(): void
  // Stop all sounds and binaural immediately.

  isActive(id: SoundId): boolean
  // True if the sound is currently playing.
}
```

### Zustand Store Actions

```typescript
setSoundVolume(id: SoundId, volume: number)   // 0–1
toggleSound(id: SoundId)                      // start or stop sound
setMasterVolume(v: number)                    // 0–1
saveMix(name: string)                         // save current active sounds
loadMix(mix: Mix)                             // load and play a saved mix
deleteMix(id: string)                         // remove from savedMixes
setTimer(minutes: number | null)              // configure sleep timer
startTimer()                                  // begin countdown
stopTimer()                                   // cancel countdown
setBinauralHz(hz: number | null)              // set or clear binaural frequency
setTheme(theme: 'dark' | 'light')             // toggle UI theme
stopAll()                                     // stop all sounds + clear state
```

---

## Sound Generation Algorithms

| Sound | Technique | Key Parameters |
|---|---|---|
| Rain | Bandpass-filtered white noise | f=1200Hz, Q=0.3, HP cutoff=400Hz |
| Thunder | Low-pass noise + exponential envelope | f<200Hz, burst every 8–28s |
| Ocean | LFO amplitude-modulated low-pass noise | LFO=0.15Hz, LP=600Hz |
| Forest | HP rustles + FM bird synthesis | Carrier 2200–3700Hz, mod ratio 2.1 |
| Fire | Low-pass noise + random gain steps | LP=400Hz, step every 50–250ms |
| Wind | Bandpass noise + LFO frequency sweep | BP sweep 400–1200Hz at 0.05Hz |
| White Noise | Flat-spectrum buffer loop | Raw random samples |
| Brown Noise | Integrated white noise | Low-pass integration (α=0.02) |
| Café | 5 narrow-BP bands + per-band LFO | 300/600/1k/1.5k/2.5kHz, Q=3 |
| Keyboard | Random burst noise, HP filtered | Burst len=15ms, HP=2000Hz |
| Fan | Sawtooth oscillator + LP filter | 60Hz, LP=150Hz |
| Crickets | 5-voice FM synthesis | 3500–4000Hz, chirp rate 18–26Hz |

---

## Design System

### Color Tokens (Dark Mode)

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#0a0a1a` | Page background |
| `--surface` | `rgba(255,255,255,0.05)` | Card / panel background |
| `--border` | `rgba(255,255,255,0.1)` | Card borders |
| `--text` | `#e2e8f0` | Primary text |
| `--text-muted` | `rgba(226,232,240,0.5)` | Secondary text |
| `--accent` | `#6366f1` | Indigo primary action |
| `--accent2` | `#06b6d4` | Cyan secondary accent |

### Design Trends Implemented

1. **Glassmorphism** — `backdrop-filter: blur(20px) saturate(1.4)` on all panels and cards, frosted glass effect over the aurora background
2. **Motion UI** — slide-down animation for the sound control panel when a card is activated; aurora waves animate continuously
3. **Micro-interactions** — volume knob `active:scale-95` on click, `hover:translateY(-2px)` on preset cards, smooth `setTargetAtTime` audio transitions
4. **Gradient accents** — gradient text on logo, gradient buttons (indigo → cyan), gradient text on timer countdown
5. **Dark mode** — full dark/light theme toggle with CSS variable swap, persisted in localStorage
6. **Skeleton loaders** — `.skeleton` CSS class with shimmer keyframe animation available for loading states
7. **Neubrutalism** — `.neu` utility class (bold border + drop-shadow) available for decorative elements
8. **SVG arc knob** — custom SVG-based volume knob with glow effect matching each sound's brand colour

---

## Performance

- **Bundle size**: 173 KB JS (56 KB gzip), 10.5 KB CSS (2.6 KB gzip)
- **No audio files**: eliminates ALL network requests for media after page load
- **Canvas animations**: `requestAnimationFrame` with cleanup on unmount; skipped when inactive
- **Audio buffering**: noise buffers (2–4s) generated once per session, looped via `AudioBufferSourceNode`
- **State persistence**: only `savedMixes`, `theme`, and `masterVolume` are serialised to localStorage (not transient audio state)
- **First Contentful Paint**: <200ms on modern hardware (pure static, no blocking resources)

---

## Security

- **No server** — static site, no backend attack surface
- **No external requests** — no CDN, no analytics, no third-party scripts
- **nginx security headers**: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (microphone + camera denied)
- **localStorage only** — no cookies, no sessions, no PII stored
- **No `eval`** — all audio synthesis uses Web Audio API primitives
- **Strict TypeScript** — compile-time type safety prevents whole classes of runtime errors

---

## Deployment

### Railway

```bash
railway login
railway new
railway up
```

### Fly.io

```bash
fly launch --dockerfile Dockerfile
fly deploy
```

### DigitalOcean App Platform

1. Fork this repo
2. New App → GitHub → select repo
3. Choose **Static Site** (Dockerfile auto-detected)
4. Port: 80

### VPS (nginx)

```bash
npm run build
rsync -av dist/ user@your-server:/var/www/ambient-flow/
# Add nginx server block pointing to /var/www/ambient-flow/
```

### Docker (anywhere)

```bash
docker-compose up -d   # starts on :3000
```

---

## Known Limitations

1. **iOS Safari AudioContext restriction** — iOS requires a user gesture before AudioContext resumes. The first tap anywhere in the app triggers resume automatically, but there may be a brief silence on first sound activation.
2. **Binaural stereo requirement** — binaural beats only work with stereo headphones/speakers. Mono output folds both channels together, eliminating the beat.
3. **No MIDI input** — future enhancement planned.
4. **No PWA offline install** — the app works offline when cached but has no install prompt or service worker yet.
5. **Firefox canvas filter** — the `filter` property on Canvas 2D context is not supported in Firefox < 121; aurora glow effects degrade gracefully.
6. **No audio recording/export** — generating a WAV file from the Web Audio output requires a `MediaStreamDestination` node; not yet implemented.

---

## Contributing

1. Fork the repo
2. `git checkout -b feat/your-feature`
3. Write code + tests (maintain 100% test pass rate)
4. Run `npm run lint && npm test && npm run build`
5. Open a PR — describe what you added and why

### Coding Standards
- TypeScript strict mode — no `any`, no `ts-ignore`
- All components must have `aria-label` or `role` on interactive elements
- New sounds require an entry in `soundDefinitions.ts` and a generator in `audioEngine.ts`
- New features require at least 2 unit tests

---

## License

MIT © 2026 AgastyaTeja1
