'use client'

import React, { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
}

const NODE_COLORS = [
  'rgba(109, 93, 252, 0.42)', // indigo
  'rgba(0, 200, 255, 0.45)',  // cyan
  'rgba(225, 0, 214, 0.36)',  // magenta
  'rgba(91, 76, 245, 0.34)',  // violet
]

/**
 * Global DBC.AI-style interactive constellation mesh + tactile film grain backdrop.
 * Renders floating colored nodes and faint connecting lines that react subtly to the cursor.
 */
export function CursorGrainBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const grainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const grainEl = grainRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    // Scale node count gently by viewport area for crisp density without clutter.
    const count = Math.min(Math.max(Math.floor((width * height) / 18000), 42), 90)
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      radius: 1.5 + Math.random() * 1.8,
      color: NODE_COLORS[i % NODE_COLORS.length],
    }))

    let mouseX = -9999
    let mouseY = -9999
    let smoothNormX = 0
    let smoothNormY = 0
    let rafId = 0

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onPointerLeave = () => {
      mouseX = -9999
      mouseY = -9999
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      // Update positions + draw subtle mesh connections.
      const maxDist = 135
      const mouseRadius = 170

      if (!prefersReducedMotion) {
        const targetNormX = mouseX > -100 ? mouseX / Math.max(width, 1) - 0.5 : 0
        const targetNormY = mouseY > -100 ? mouseY / Math.max(height, 1) - 0.5 : 0
        smoothNormX += (targetNormX - smoothNormX) * 0.06
        smoothNormY += (targetNormY - smoothNormY) * 0.06

        if (grainEl) {
          const sx = (smoothNormX * -22).toFixed(2)
          const sy = (smoothNormY * -22).toFixed(2)
          grainEl.style.transform = `translate3d(${sx}px, ${sy}px, 0)`
        }

        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy

          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          if (p.y > height + 10) p.y = -10

          // Gentle attraction/drift around cursor.
          if (mouseX > -100) {
            const dx = mouseX - p.x
            const dy = mouseY - p.y
            const dist = Math.hypot(dx, dy)
            if (dist < mouseRadius && dist > 1) {
              const force = (1 - dist / mouseRadius) * 0.25
              p.x -= (dx / dist) * force
              p.y -= (dy / dist) * force
            }
          }
        }
      }

      // Draw faint node-to-node lines.
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14
            ctx.strokeStyle = `rgba(109, 93, 252, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Connect nearby nodes to the cursor.
        if (mouseX > -100) {
          const dMouse = Math.hypot(a.x - mouseX, a.y - mouseY)
          if (dMouse < mouseRadius) {
            const alpha = (1 - dMouse / mouseRadius) * 0.28
            ctx.strokeStyle = `rgba(0, 180, 255, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.9
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouseX, mouseY)
            ctx.stroke()
          }
        }
      }

      // Draw nodes.
      for (const p of particles) {
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    drawFrame()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F4F5FB]"
    >
      {/* Interactive constellation particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />

      {/* Subtle corner color haze matching DBC.AI */}
      <div className="absolute -top-32 left-1/4 size-[520px] rounded-full bg-[#6D5DFC]/8 blur-3xl" />
      <div className="absolute bottom-0 right-0 size-[480px] rounded-full bg-[#00C8FF]/8 blur-3xl" />
      <div className="absolute bottom-1/4 left-0 size-[420px] rounded-full bg-[#E100D6]/5 blur-3xl" />

      {/* Visible fine tactile grain layer shifting with cursor */}
      <div
        ref={grainRef}
        className="absolute -inset-8 opacity-[0.09] mix-blend-multiply will-change-transform"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
        }}
      />
    </div>
  )
}
