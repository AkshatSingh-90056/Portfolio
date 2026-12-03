import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function FluidIntroPlayer({
  label = '60 FPS SIMULATION DEMO',
  aspect = 'aspect-video',
}) {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const [playing, setPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setElapsed((prev) => (prev >= 10 ? 0 : +(prev + 0.1).toFixed(1)))
    }, 100)
    return () => clearInterval(timer)
  }, [playing])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animationId
    let isVisible = true
    const mouse = { x: -999, y: -999 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width))
      canvas.height = Math.max(1, Math.floor(rect.height))
      ctx.fillStyle = theme === 'dark' ? '#071124' : '#f4f2ec'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    // 450 flow-field stream particles forming swirling vortices
    const COUNT = 450
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: 1.1 + Math.random() * 1.4,
      life: Math.random() * 140,
      maxLife: 80 + Math.random() * 100,
    }))

    // Two rotating vortex centers for fluid curl motion
    const getFlowAngle = (x, y, t, w, h) => {
      const nx = x / w
      const ny = y / h

      const v1x = 0.32 + Math.sin(t * 0.6) * 0.08
      const v1y = 0.48 + Math.cos(t * 0.5) * 0.08
      const v2x = 0.72 + Math.cos(t * 0.55) * 0.08
      const v2y = 0.52 + Math.sin(t * 0.65) * 0.08

      const d1x = nx - v1x
      const d1y = ny - v1y
      const d2x = nx - v2x
      const d2y = ny - v2y

      const a1 = Math.atan2(d1y, d1x) + Math.PI / 2
      const a2 = Math.atan2(d2y, d2x) - Math.PI / 2

      const w1 = 1 / (d1x * d1x + d1y * d1y + 0.04)
      const w2 = 1 / (d2x * d2x + d2y * d2y + 0.04)

      const vx = Math.cos(a1) * w1 + Math.cos(a2) * w2 + Math.sin(ny * 6 + t) * 1.5
      const vy = Math.sin(a1) * w1 + Math.sin(a2) * w2 + Math.cos(nx * 6 - t) * 1.5
      return Math.atan2(vy, vx)
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onMouseLeave = () => {
      mouse.x = -999
      mouse.y = -999
    }

    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.1 }
    )
    observer.observe(canvas)

    let time = 0
    const render = () => {
      if (isVisible && playing) {
        time += 0.012
        // Soft trail fade creates silky fluid ribbons
        ctx.fillStyle =
          theme === 'dark' ? 'rgba(7, 17, 36, 0.09)' : 'rgba(244, 242, 236, 0.09)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        for (const p of particles) {
          const prevX = p.x
          const prevY = p.y

          const angle = getFlowAngle(p.x, p.y, time, canvas.width, canvas.height)
          let vx = Math.cos(angle) * p.speed
          let vy = Math.sin(angle) * p.speed

          // Subtle cursor swirl
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < 85 && dist > 1) {
            const push = (85 - dist) / 85
            vx += (-dy / dist) * push * 2.5
            vy += (dx / dist) * push * 2.5
          }

          p.x += vx
          p.y += vy
          p.life += 1

          const outOfBounds =
            p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height
          if (outOfBounds || p.life > p.maxLife) {
            p.x = Math.random() * canvas.width
            p.y = Math.random() * canvas.height
            p.life = 0
            continue
          }

          ctx.beginPath()
          ctx.moveTo(prevX, prevY)
          ctx.lineTo(p.x, p.y)
          ctx.strokeStyle =
            theme === 'dark'
              ? 'rgba(56, 189, 248, 0.55)'
              : 'rgba(30, 35, 42, 0.38)'
          ctx.lineWidth = 1.25
          ctx.stroke()
        }
      }
      animationId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
      observer.disconnect()
    }
  }, [theme, playing])

  const formatTime = (sec) => `00:${String(Math.floor(sec)).padStart(2, '0')}`

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-sm border ${aspect}`}
      style={{
        borderColor: 'var(--border)',
        backgroundColor: theme === 'dark' ? '#071124' : '#f4f2ec',
      }}
    >
      {/* Top HUD label */}
      <div className="pointer-events-none absolute top-2.5 left-3 z-10 font-mono text-[10px] tracking-widest uppercase opacity-75">
        {label}
      </div>

      {/* Interactive Fluid Canvas */}
      <canvas ref={canvasRef} className="h-full w-full flex-1" />

      {/* Bottom Video-Player Bar */}
      <div
        className="z-10 flex items-center gap-3 border-t px-3 py-1.5 font-mono text-[10px]"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--text-secondary)',
        }}
        onClick={(e) => e.preventDefault()}
      >
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setPlaying((p) => !p)
          }}
          className="cursor-pointer transition-opacity hover:opacity-100"
          aria-label={playing ? 'Pause simulation' : 'Play simulation'}
        >
          {playing ? <Pause size={12} /> : <Play size={12} />}
        </button>

        {/* Progress Bar */}
        <div
          className="h-1 flex-1 overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--border)' }}
        >
          <div
            className="h-full transition-all duration-100"
            style={{
              width: `${(elapsed / 10) * 100}%`,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>

        <span>{formatTime(elapsed)} / 00:10</span>
      </div>
    </div>
  )
}