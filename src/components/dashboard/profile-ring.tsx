'use client'

import React from 'react'

interface ProfileRingProps {
  /** Completion percentage between 0 and 100. */
  percentage: number
  /** User initials displayed in the center of the ring. */
  initials: string
  size?: number
  strokeWidth?: number
}

/** Circular SVG progress status ring around the user's avatar initials. */
export function ProfileRing({
  percentage,
  initials,
  size = 64,
  strokeWidth = 5,
}: ProfileRingProps) {
  const clamped = Math.max(0, Math.min(100, percentage))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (clamped / 100) * circumference
  const isComplete = clamped === 100

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-label={`Profile ${clamped}% complete`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-border"
        />
        {/* Active progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={
            isComplete
              ? 'text-[#4D7C4F] transition-all duration-500 ease-out'
              : 'text-primary transition-all duration-500 ease-out'
          }
        />
      </svg>

      {/* Center avatar */}
      <div className="absolute inset-1.5 flex items-center justify-center rounded-full bg-secondary font-slab text-lg font-black text-foreground">
        {initials}
      </div>

      {/* Round percentage pill */}
      <span
        className={
          isComplete
            ? 'absolute -bottom-1 -right-1 rounded-full bg-[#4D7C4F] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-xs ring-2 ring-sidebar'
            : 'absolute -bottom-1 -right-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold leading-none text-primary-foreground shadow-xs ring-2 ring-sidebar'
        }
      >
        {clamped}%
      </span>
    </div>
  )
}
