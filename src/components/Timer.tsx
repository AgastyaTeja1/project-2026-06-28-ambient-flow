import { useEffect, useState, useCallback } from 'react'
import { useStore } from '../lib/store'
import { formatTime } from '../lib/utils'

const PRESETS_MIN = [5, 15, 30, 45, 60, 90]

export function Timer() {
  const { timer, setTimer, startTimer, stopTimer, stopAll } = useStore()
  const [remaining, setRemaining] = useState<number | null>(null)

  useEffect(() => {
    if (!timer.active || !timer.startedAt || !timer.durationMinutes) {
      setRemaining(null)
      return
    }
    const interval = setInterval(() => {
      const elapsed = Date.now() - timer.startedAt!
      const totalMs = timer.durationMinutes! * 60 * 1000
      const left = totalMs - elapsed
      if (left <= 0) {
        setRemaining(0)
        stopTimer()
        stopAll()
      } else {
        setRemaining(left)
      }
    }, 500)
    return () => clearInterval(interval)
  }, [timer, stopTimer, stopAll])

  const handleStart = useCallback(() => {
    if (!timer.durationMinutes) return
    startTimer()
  }, [timer.durationMinutes, startTimer])

  return (
    <div className="timer-panel glass-panel">
      <h3 className="panel-title">⏱ Sleep Timer</h3>

      <div className="timer-presets">
        {PRESETS_MIN.map((m) => (
          <button
            key={m}
            className={`timer-preset-btn${timer.durationMinutes === m ? ' active' : ''}`}
            onClick={() => setTimer(m)}
            aria-pressed={timer.durationMinutes === m}
          >
            {m}m
          </button>
        ))}
      </div>

      {timer.active && remaining !== null ? (
        <div className="timer-active">
          <div className="timer-countdown" aria-live="polite" aria-label={`Time remaining: ${formatTime(remaining)}`}>
            {formatTime(remaining)}
          </div>
          <button className="btn btn--ghost" onClick={stopTimer}>
            Cancel
          </button>
        </div>
      ) : (
        <button
          className="btn btn--primary"
          onClick={handleStart}
          disabled={!timer.durationMinutes}
        >
          Start Timer
        </button>
      )}
    </div>
  )
}
