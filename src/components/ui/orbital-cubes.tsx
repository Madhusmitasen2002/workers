'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface OrbitalCubesProps {
  compact?: boolean
  className?: string
}

/**
 * True CSS preserve-3d beveled glowing cubes inside concentric rotating dashed rings,
 * with smooth cursor-reactive 3D tilt inspired by the DBC.AI reference aesthetic.
 */
export function OrbitalCubes({ compact = false, className = '' }: OrbitalCubesProps) {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) return

    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let rafId = 0

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5
      targetX = nx * 14
      targetY = ny * -12
    }

    const tick = () => {
      curX += (targetX - curX) * 0.08
      curY += (targetY - curY) * 0.08
      stage.style.transform = `perspective(900px) rotateX(${curY.toFixed(2)}deg) rotateY(${curX.toFixed(2)}deg)`
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  const size = compact ? 96 : 112
  const half = size / 2

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        compact ? 'h-[310px] w-[310px]' : 'h-[350px] w-[350px] xl:h-[380px] xl:w-[380px]'
      } ${className}`}
    >
      {/* Outer Dashed Orbital Ring + Glowing Satellites */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-slate-500/35"
      >
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 size-2 rounded-full bg-[#00C8FF] shadow-[0_0_12px_#00C8FF]" />
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 size-2 rounded-full bg-[#00C8FF] shadow-[0_0_12px_#00C8FF]" />
        <span className="absolute bottom-10 left-5 size-2 rounded-full bg-[#F43F5E] shadow-[0_0_12px_#F43F5E]" />
      </motion.div>

      {/* Inner Dashed Orbital Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-9 sm:inset-11 rounded-full border border-dashed border-slate-500/30"
      >
        <span className="absolute top-1/4 -left-0.5 size-1.5 rounded-full bg-[#E100D6] shadow-[0_0_10px_#E100D6]" />
        <span className="absolute bottom-4 right-10 size-1.5 rounded-full bg-[#6D5DFC] shadow-[0_0_10px_#6D5DFC]" />
      </motion.div>

      {/* Soft ambient floor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 size-40 rounded-full bg-[#00C8FF]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 size-40 rounded-full bg-[#E100D6]/12 blur-3xl"
      />

      {/* Cursor-Reactive 3D Stage */}
      <div
        ref={stageRef}
        className="relative z-10 flex flex-col items-center gap-7"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top Cyan 3D Cube */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
          style={{
            width: size,
            height: size,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-10deg) rotateY(22deg)',
          }}
        >
          {/* Glowing Antenna */}
          <div
            className="absolute left-1/2 -top-7 flex -translate-x-1/2 flex-col items-center"
            style={{ transform: `translateZ(0px)` }}
          >
            <span className="size-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_14px_#00C8FF]" />
            <span className="h-5 w-1 bg-gradient-to-b from-[#00C8FF] to-[#082F49]" />
          </div>

          {/* Front Face */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-[10px] border border-[#00C8FF]/45 bg-gradient-to-br from-[#0A2540] via-[#041222] to-[#020812] shadow-[inset_0_0_24px_rgba(0,200,255,0.22),0_20px_42px_rgba(2,12,27,0.45)]"
            style={{ transform: `translateZ(${half}px)` }}
          >
            <div className="flex items-center gap-5">
              <span className="size-3 rounded-full bg-[#67E8F9] shadow-[0_0_16px_4px_rgba(0,200,255,0.75)]" />
              <span className="size-3 rounded-full bg-[#67E8F9] shadow-[0_0_16px_4px_rgba(0,200,255,0.75)]" />
            </div>
            <span className="mt-4 h-1 w-5 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#00C8FF]" />
            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-[#22D3EE]/80 shadow-[0_0_6px_#00C8FF]" />
              <span className="size-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_6px_#00C8FF]" />
              <span className="size-1.5 rounded-full bg-[#22D3EE]/80 shadow-[0_0_6px_#00C8FF]" />
            </div>
          </div>

          {/* Left Shaded Side Face */}
          <div
            className="absolute inset-0 rounded-[10px] border border-[#00C8FF]/20 bg-gradient-to-b from-[#030D1A] via-[#020812] to-[#01040A]"
            style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
          />

          {/* Top Bevel Face */}
          <div
            className="absolute inset-0 rounded-[10px] border border-[#00C8FF]/30 bg-gradient-to-br from-[#0F3557] to-[#05182C]"
            style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
          />
        </motion.div>

        {/* Bottom Magenta / Amber 3D Cube */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="relative -translate-x-2"
          style={{
            width: size,
            height: size,
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-8deg) rotateY(-18deg)',
          }}
        >
          {/* Front Face */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-[10px] border border-[#E100D6]/45 bg-gradient-to-br from-[#300921] via-[#170615] to-[#09030C] shadow-[inset_0_0_24px_rgba(225,0,214,0.2),0_22px_44px_rgba(25,5,20,0.48)]"
            style={{ transform: `translateZ(${half}px)` }}
          >
            <div className="flex items-center gap-5">
              <span className="size-3 rounded-full bg-[#FDA4AF] shadow-[0_0_16px_4px_rgba(244,63,94,0.7)]" />
              <span className="size-3 rounded-full bg-[#FDA4AF] shadow-[0_0_16px_4px_rgba(244,63,94,0.7)]" />
            </div>
            <span className="mt-4 h-1.5 w-10 rounded-full bg-gradient-to-r from-[#E100D6] via-[#FB7185] to-[#FACC15] shadow-[0_0_12px_rgba(251,113,133,0.75)]" />
            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="h-0.5 w-2.5 rounded-full bg-[#FACC15]/85" />
              <span className="h-0.5 w-2 rounded-full bg-[#FB7185]/85" />
              <span className="size-1 rounded-full bg-[#E100D6]" />
            </div>
          </div>

          {/* Right Shaded Side Face */}
          <div
            className="absolute inset-0 rounded-[10px] border border-[#E100D6]/20 bg-gradient-to-b from-[#1A0513] via-[#0D030A] to-[#050105]"
            style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
          />

          {/* Top Bevel Face */}
          <div
            className="absolute inset-0 rounded-[10px] border border-[#E100D6]/28 bg-gradient-to-br from-[#3E0D2C] to-[#1A0614]"
            style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
          />
        </motion.div>
      </div>
    </div>
  )
}
