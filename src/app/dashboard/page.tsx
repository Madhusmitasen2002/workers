import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import {
  Briefcase,
  CheckCircle2,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  User as UserIcon,
  Zap,
} from 'lucide-react'
import { auth } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { SignOutButton } from '@/components/auth/sign-out-button'

export const metadata: Metadata = {
  title: 'Dashboard — AiPay Workspace',
  description: 'Manage your shifts, profile details, and instant UPI payouts.',
}

async function DashboardContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect('/login')
  }

  const { user } = session
  const fullAddress = [
    user.addressLine1,
    user.addressLine2,
    user.city,
    user.state,
    user.postalCode,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <IndianRupee className="size-4 stroke-[2.5]" />
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-slab text-distressed text-2xl font-black tracking-tight text-primary">
                AiPay
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Workspace
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-muted-foreground sm:inline">
              {user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 space-y-8">
        {/* Welcome Banner */}
        <section className="rounded-2xl border border-border bg-secondary p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-1.5">
                Worker Dashboard
              </p>
              <h1 className="font-slab text-distressed text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                Welcome, {user.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-xl">
                Your AiPay Workspace profile is active. Browse verified shifts around your schedule and get instant UPI payouts.
              </p>
            </div>
            <Button
              size="lg"
              className="h-11 px-5 font-semibold shrink-0"
              nativeButton={false}
              render={<Link href="/#opportunities" />}
            >
              Browse Shifts
            </Button>
          </div>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Total Earnings
              </span>
              <IndianRupee className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">₹0</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Complete your first shift to start earning
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Completed Shifts
              </span>
              <Briefcase className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">0</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Flexible part-time &amp; weekend shifts
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Payout Speed
              </span>
              <Zap className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">
              Instant
            </p>
            <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-[#4D7C4F]" />
              Same-day UPI settlement ready
            </p>
          </div>
        </section>

        {/* Worker Profile Details */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="font-slab text-2xl font-black text-foreground mb-5">
            Your Profile Details
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <UserIcon className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Full Name
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.name}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Mail className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email Address
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Phone className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Phone Number
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.phoneNumber || 'Not provided'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <MapPin className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Address
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {fullAddress || 'Not provided'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function DashboardFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-sm font-medium text-muted-foreground">
        Loading your workspace...
      </p>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  )
}
