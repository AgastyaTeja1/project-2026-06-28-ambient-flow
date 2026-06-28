import { useEffect, useRef } from 'react'

interface Props {
  color: string
}

export function WaveformBar({ color }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number>(0)
  const phaseRef = useRef<number>(Math.random() * Math.PI * 2)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      const { width, height } = canvas
      ctx.clearRect(0, 0, width, height)
      phaseRef.current += 0.08

      const bars = 24
      const barW = width / bars - 1

      for (let i = 0; i < bars; i++) {
        const t = phaseRef.current + (i / bars) * Math.PI * 2
        const h = (Math.sin(t) * 0.4 + 0.6) * height * 0.85 * (0.7 + Math.random() * 0.3)
        const x = i * (barW + 1)
        const y = (height - h) / 2

        ctx.fillStyle = color
        ctx.globalAlpha = 0.6 + Math.sin(t) * 0.2
        ctx.beginPath()
        ctx.roundRect(x, y, barW, h, 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      frameRef.current = requestAnimationFrame(draw)
    }

    frameRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frameRef.current)
  }, [color])

  return (
    <canvas
      ref={canvasRef}
      width={160}
      height={36}
      className="waveform"
      aria-hidden="true"
    />
  )
}
