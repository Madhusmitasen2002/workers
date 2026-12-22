import React from 'react'
import Link from 'next/link'
import { type LucideIcon } from 'lucide-react'
import { DbcLogo } from '@/components/ui/dbc-logo'
import { OrbitalCubes } from '@/components/ui/orbital-cubes'

interface HighlightItem {
  icon: LucideIcon
  label: string
}

const DEFAULT_LABELS = [
  'Instant UPI Payouts',
  'Flexible Shifts',
  'Verified Workplaces',
]

interface AuthShellProps {
  /** Headline rendered on the left branding panel. */
  panelTitle: React.ReactNode
  /** Supporting copy rendered below the headline on the left panel. */
  panelDescription: string
  /** Optional list of feature highlights; defaults to core DBC.AI benefits. */
  highlights?: HighlightItem[]
  /** Card heading above the form. */
  formTitle: string
  /** Subtitle / alternate-action prompt rendered below the card heading. */
  formSubtitle: React.ReactNode
  children: React.ReactNode
}

/** Split-screen authentication shell with DBC.AI constellation backdrop and 3D orbital cubes. */
export function AuthShell({
  panelTitle,
  panelDescription,
  highlights,
  formTitle,
  formSubtitle,
  children,
}: AuthShellProps) {
  const labels = highlights ? highlights.map((h) => h.label) : DEFAULT_LABELS

  return (
    <div className="min-h-screen flex bg-transparent text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Left Panel - Branding & True 3D Orbital Cubes */}
      <aside className="hidden lg:flex lg:w-[48%] bg-white/40 px-10 py-10 xl:px-14 xl:py-12 flex-col justify-between relative overflow-hidden border-r border-border/70 backdrop-blur-[2px]">
        <div className="relative z-10">
          <Link href="/" className="group flex items-center w-fit">
            <DbcLogo />
          </Link>
        </div>

        <div className="relative z-10 my-6">
          <h1 className="text-[2.35rem] xl:text-[2.75rem] leading-[1.08] font-extrabold tracking-tight text-foreground mb-4">
            {panelTitle}
          </h1>
          <p className="text-muted-foreground text-base max-w-md leading-relaxed">
            {panelDescription}
          </p>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/80 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {labels.map((label, idx) => (
              <React.Fragment key={label}>
                {idx > 0 && <span className="text-border">•</span>}
                <span>{label}</span>
              </React.Fragment>
            ))}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-center">
          <OrbitalCubes />
        </div>
      </aside>

      {/* Right Panel - Form */}
      <main className="relative flex-1 flex items-center justify-center p-6 sm:p-12 overflow-hidden">
        <div className="relative z-10 w-full max-w-md">
          <Link href="/" className="lg:hidden flex items-center justify-center mb-8">
            <DbcLogo size="sm" />
          </Link>

          <div className="overflow-hidden rounded-2xl border border-border bg-white/90 backdrop-blur-md shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="h-1 w-full bg-dbc-gradient" />

            <div className="p-8 sm:p-10">
              <div className="mb-7">
                <h2 className="text-3xl font-extrabold tracking-tight text-foreground mb-1.5">
                  {formTitle}
                </h2>
                <p className="text-sm text-muted-foreground">{formSubtitle}</p>
              </div>

              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
