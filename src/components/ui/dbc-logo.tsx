import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface DbcLogoProps {
  size?: 'sm' | 'md'
  className?: string
}

/** Renders the clean DBC.AI gradient logo. */
export function DbcLogo({ size = 'md', className }: DbcLogoProps) {
  return (
    <Image
      src="/images/dbc-ai-logo.png"
      alt="DBC.AI"
      width={152}
      height={42}
      unoptimized
      priority
      className={cn(
        'w-auto object-contain select-none',
        size === 'sm' ? 'h-5' : 'h-6 sm:h-7',
        className
      )}
    />
  )
}
