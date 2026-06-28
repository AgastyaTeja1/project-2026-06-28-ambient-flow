import { useCallback, useRef } from 'react'
import { clamp } from '../lib/utils'

interface Props {
  value: number
  onChange: (v: number) => void
  color: string
}

export function VolumeKnob({ value, onChange, color }: Props) {
  const dragStart = useRef<{ y: number; value: number } | null>(null)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      dragStart.current = { y: e.clientY, value }

      const onMove = (ev: MouseEvent) => {
        if (!dragStart.current) return
        const delta = (dragStart.current.y - ev.clientY) / 120
        onChange(clamp(dragStart.current.value + delta, 0, 1))
      }
      const onUp = () => {
        dragStart.current = null
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('mouseup', onUp)
      }
      window.addEventListener('mousemove', onMove)
      window.addEventListener('mouseup', onUp)
    },
    [value, onChange]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') onChange(clamp(value + 0.05, 0, 1))
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') onChange(clamp(value - 0.05, 0, 1))
    },
    [value, onChange]
  )

  const rotation = -135 + value * 270
  const pct = Math.round(value * 100)

  return (
    <div
      className="knob"
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={`Volume: ${pct}%`}
      tabIndex={0}
      onMouseDown={handleMouseDown}
      onKeyDown={handleKeyDown}
    >
      <svg viewBox="0 0 40 40" width="48" height="48">
        {/* track */}
        <circle
          cx="20" cy="20" r="14"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="3"
          strokeDasharray="87.96"
          strokeDashoffset="22"
          strokeLinecap="round"
          transform="rotate(135 20 20)"
        />
        {/* fill */}
        <circle
          cx="20" cy="20" r="14"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeDasharray={`${value * 87.96} 87.96`}
          strokeDashoffset="22"
          strokeLinecap="round"
          transform="rotate(135 20 20)"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
        {/* knob dot */}
        <g transform={`rotate(${rotation} 20 20)`}>
          <circle cx="20" cy="8" r="2.5" fill={color} />
        </g>
      </svg>
      <span className="knob__label">{pct}%</span>
    </div>
  )
}
