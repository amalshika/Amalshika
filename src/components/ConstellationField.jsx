import { useEffect, useRef } from 'react'

/**
 * ConstellationField — the page's signature element.
 * A field of softly drifting dots that draw faint violet connecting lines
 * to nearby dots and to the cursor, evoking both "network/tech" and
 * "hand-drawn linework" — a bridge between Amalshika's CS and design sides.
 */
export default function ConstellationField({ density = 70 }) {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let width, height
    let points = []

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function resize() {
      width = canvas.parentElement.offsetWidth
      height = canvas.parentElement.offsetHeight
      canvas.width = width
      canvas.height = height
      const count = Math.min(density, Math.floor((width * height) / 14000))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.6 + 0.6,
      }))
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouse.current.x = e.clientX - rect.left
      mouse.current.y = e.clientY - rect.top
    }

    function onMouseLeave() {
      mouse.current.x = -9999
      mouse.current.y = -9999
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)

      // Update positions
      points.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx
          p.y += p.vy
        }
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      })

      // Draw connections
      const linkDist = 130
      const mouseLinkDist = 180

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i]
          const b = points[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < linkDist) {
            const opacity = (1 - dist / linkDist) * 0.18
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Connection to mouse
        const mdx = points[i].x - mouse.current.x
        const mdy = points[i].y - mouse.current.y
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
        if (mdist < mouseLinkDist) {
          const opacity = (1 - mdist / mouseLinkDist) * 0.55
          ctx.strokeStyle = `rgba(200, 150, 255, ${opacity})`
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(points[i].x, points[i].y)
          ctx.lineTo(mouse.current.x, mouse.current.y)
          ctx.stroke()
        }
      }

      // Draw points
      points.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(216, 180, 254, 0.65)'
        ctx.fill()
      })

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    canvas.parentElement.addEventListener('mousemove', onMouseMove)
    canvas.parentElement.addEventListener('mouseleave', onMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      canvas.parentElement?.removeEventListener('mousemove', onMouseMove)
      canvas.parentElement?.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      className="constellation-canvas"
      aria-hidden="true"
    />
  )
}
