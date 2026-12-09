import { useEffect, useRef } from 'react'

export default function TechBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0, height = 0, frame = 0
    let particles = []
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = Array.from({ length: Math.min(40, Math.floor(width / 30)) }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
        r: Math.random() * 1.5 + .5,
      }))
    }
    let last = 0
    const draw = (now = 0) => {
      if (!reduceMotion) frame = requestAnimationFrame(draw)
      if (now && now - last < 33) return
      last = now
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p, i) => {
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(119, 205, 238, .48)'
        ctx.fill()
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x, dy = p.y - q.y
          const distance = Math.hypot(dx, dy)
          if (distance < 105) {
            if ((i + j) % 11 === 0) {
              const k = (now / 1400 + i * .13) % 1
              ctx.fillStyle = '#59e4ec'
              ctx.fillRect(p.x - dx * k - 1, p.y - dy * k - 1, 2.5, 2.5)
            }
            ctx.beginPath()
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(117, 133, 255, ${.12 * (1 - distance / 105)})`
            ctx.lineWidth = .7; ctx.stroke()
          }
        }
      })
    }
    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
}