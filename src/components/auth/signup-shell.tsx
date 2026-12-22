import React from 'react'
import Link from 'next/link'
import { DbcLogo } from '@/components/ui/dbc-logo'
import { OrbitalCubes } from '@/components/ui/orbital-cubes'

const BENEFITS = [
  { metric: 'Verified', label: 'Local workplaces' },
  { metric: 'Instant', label: 'UPI settlements' },
  { metric: '₹0 Fee', label: 'Free to join' },
] as const

/** 2-column registration layout with DBC.AI constellation backdrop and 3D orbital cubes. */
export function SignupShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-transparent text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 pb-2 sm:px-8">
        <Link href="/" className="group flex items-center">
          <DbcLogo />
        </Link>
        <Link
          href="/login"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          Already registered?{' '}
          <span className="font-semibold text-primary underline underline-offset-4">
            Sign in
          </span>
        </Link>
      </header>

      {/* Main 2-Column Content */}
      <main className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 py-6 sm:px-8 lg:grid-cols-12 lg:gap-12 xl:gap-16 lg:py-8">
        {/* Left Column */}
        <section className="lg:col-span-5 flex flex-col justify-between pt-2 lg:pt-4 lg:pr-2">
          <div>
            <h1 className="text-[2.1rem] sm:text-[2.5rem] font-extrabold leading-[1.12] tracking-tight text-foreground">
              Join <span className="text-dbc-gradient">DBC.AI</span>{' '}
              to find work and earn income
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Register in a few minutes and access verified local shifts,
              transparent pay rates, and same-day UPI payouts.
            </p>

            {/* Clean Typographic Metric Row */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-border/80 py-4">
              {BENEFITS.map(({ metric, label }) => (
                <div key={metric}>
                  <p className="text-sm font-extrabold text-foreground">{metric}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* True 3D Orbital Cubes */}
          <div className="relative mt-6 hidden lg:flex items-center justify-center">
            <OrbitalCubes compact />
          </div>
        </section>

        {/* Right Column: Elevated Registration Card */}
        <section className="lg:col-span-7">{children}</section>
      </main>
    </div>
  )
}
