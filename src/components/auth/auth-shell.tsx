import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, IndianRupee, ShieldCheck, Zap, type LucideIcon } from 'lucide-react'

interface HighlightItem {
  icon: LucideIcon
  label: string
}

const DEFAULT_HIGHLIGHTS: HighlightItem[] = [
  { icon: Zap, label: 'Instant ₹ UPI Payouts' },
  { icon: Clock, label: 'Flexible Part-Time Shifts' },
  { icon: ShieldCheck, label: 'Verified Workplaces' },
]

interface AuthShellProps {
  /** Headline rendered on the left branding panel. */
  panelTitle: React.ReactNode
  /** Supporting copy rendered below the headline on the left panel. */
  panelDescription: string
  /** Optional list of feature highlights; defaults to core Kaam Pay Workspace benefits. */
  highlights?: HighlightItem[]
  /** Card heading above the form. */
  formTitle: string
  /** Subtitle / alternate-action prompt rendered below the card heading. */
  formSubtitle: React.ReactNode
  children: React.ReactNode
}

/** Split-screen authentication shell using Kaam Pay Workspace theme tokens and typography. */
export function AuthShell({
  panelTitle,
  panelDescription,
  highlights = DEFAULT_HIGHLIGHTS,
  formTitle,
  formSubtitle,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen flex bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Left Panel - Branding & Workers Illustration */}
      <aside className="hidden lg:flex lg:w-[46%] bg-secondary px-10 pt-10 pb-0 xl:px-12 xl:pt-12 flex-col justify-between relative overflow-hidden border-r border-border">
        {/* Halftone Dots matching HeroSection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-8 grid grid-cols-6 gap-2"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="size-1.5 rounded-full bg-foreground/15" />
          ))}
        </div>

        {/* Brand Logo matching Navbar */}
        <div className="relative z-10">
          <Link href="/" className="group flex items-center gap-2.5 w-fit">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <IndianRupee className="size-4 stroke-[2.5]" />
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-slab text-distressed text-2xl font-black tracking-tight text-primary">
                Kaam Pay
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Workspace
              </span>
            </div>
          </Link>
        </div>

        {/* Editorial Headline + Highlights */}
        <div className="relative z-10 mt-8 mb-4">
          <h1 className="font-slab text-distressed origin-top-left scale-y-[1.08] text-[2.4rem] xl:text-[2.85rem] leading-[1.04] font-black mb-5 tracking-tight text-foreground">
            {panelTitle}
          </h1>
          <p className="text-muted-foreground text-base xl:text-[1.05rem] mb-6 max-w-md leading-relaxed">
            {panelDescription}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border pt-4">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-foreground/85"
              >
                <Icon className="size-4 text-primary shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Workers Working & Training Illustration (Transparent PNG) */}
        <div className="relative z-10 mt-auto pt-2 flex justify-center">
          <Image
            src="/images/auth-workers-training.png"
            alt="Kaam Pay Workspace workers training and collaborating on shifts"
            width={1055}
            height={737}
            priority
            className="w-full max-w-[460px] h-auto object-contain select-none drop-shadow-[0_12px_24px_rgba(44,38,32,0.08)]"
          />
        </div>
      </aside>

      {/* Right Panel - Form */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-background relative">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="lg:hidden flex items-center justify-center gap-2.5 mb-8">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <IndianRupee className="size-4 stroke-[2.5]" />
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-slab text-distressed text-xl font-black tracking-tight text-primary">
                Kaam Pay
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Workspace
              </span>
            </div>
          </Link>

          <div className="bg-card text-card-foreground rounded-2xl shadow-sm p-8 sm:p-10 border border-border">
            <div className="mb-7">
              <h2 className="font-slab text-distressed text-3xl font-black text-foreground mb-1.5 tracking-tight">
                {formTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{formSubtitle}</p>
            </div>

            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
