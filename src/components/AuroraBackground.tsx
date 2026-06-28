import { useEffect, useRef } from 'react'
import { useStore } from '../lib/store'

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number>(0)
  const { sounds } = useStore()
  const activeCount = Object.values(sounds).filter((s) => s.active).length

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let t = 0
    const intensity = Math.min(activeCount / 4, 1)

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      t += 0.003
      const { width, height } = canvas

      ctx.clearRect(0, 0, width, height)

      // Aurora bands
      const bands = [
        { y: 0.2, color: '99, 102, 241', speed: 1 },
        { y: 0.4, color: '6, 182, 212', speed: 0.7 },
        { y: 0.15, color: '139, 92, 246', speed: 1.3 },
      ]

      bands.forEach((band) => {
        const grad = ctx.createLinearGradient(0, 0, 0, height)
        const alpha = (0.03 + intensity * 0.08) * (0.7 + Math.sin(t * band.speed) * 0.3)
        grad.addColorStop(0, `rgba(${band.color}, 0)`)
        grad.addColorStop(band.y, `rgba(${band.color}, ${alpha})`)
        grad.addColorStop(1, `rgba(${band.color}, 0)`)
        ctx.fillStyle = grad

        ctx.beginPath()
        ctx.moveTo(0, 0)
        for (let x = 0; x <= width; x += 20) {
          const wave =
            Math.sin(x * 0.005 + t * band.speed) * 60 +
            Math.sin(x * 0.003 + t * 0.7) * 30
          ctx.lineTo(x, height * band.y + wave)
        }
        ctx.lineTo(width, height)
        ctx.lineTo(0, height)
        ctx.closePath()
        ctx.fill()
      })

      frameRef.current = requestAnimationFrame(draw)
    }

    frameRef.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [activeCount])

  return <canvas ref={canvasRef} className="aurora-bg" aria-hidden="true" />
}
